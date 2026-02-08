"""
Clustering Sandbox API
FastAPI backend for clustering algorithm comparison
"""
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional, Literal
import numpy as np
import pandas as pd
from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans, DBSCAN, GaussianMixture
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.manifold import TSNE
from sklearn.metrics import silhouette_score, davies_bouldin_score, calinski_harabasz_score
import hdbscan
import io
import json

app = FastAPI(title="Clustering Sandbox API", version="1.0.0")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================================================
# Data Models
# ============================================================================

class SyntheticDataParams(BaseModel):
    n_clusters: int = Field(default=3, ge=2, le=10, description="Number of clusters")
    spread: float = Field(default=1.5, ge=0.1, le=5.0, description="Cluster separation")
    density: int = Field(default=100, ge=10, le=500, description="Points per cluster")
    noise: float = Field(default=0.0, ge=0.0, le=0.5, description="Noise ratio (0-0.5)")
    dimensionality: int = Field(default=2, ge=2, le=20, description="Number of features")
    random_state: int = Field(default=42, description="Random seed for reproducibility")

class KMeansParams(BaseModel):
    n_clusters: int = Field(default=3, ge=2, le=10)
    max_iter: int = Field(default=300, ge=10, le=1000)
    n_init: int = Field(default=10, ge=1, le=50)

class DBSCANParams(BaseModel):
    eps: float = Field(default=0.5, ge=0.01, le=5.0)
    min_samples: int = Field(default=5, ge=1, le=50)

class HDBSCANParams(BaseModel):
    min_cluster_size: int = Field(default=5, ge=2, le=100)
    min_samples: int = Field(default=5, ge=1, le=50)

class GMMParams(BaseModel):
    n_components: int = Field(default=3, ge=2, le=10)
    covariance_type: Literal["full", "tied", "diag", "spherical"] = Field(default="full")

class ClusterRequest(BaseModel):
    data_params: SyntheticDataParams
    algorithm: Literal["kmeans", "dbscan", "hdbscan", "gmm"]
    algorithm_params: dict
    reduction_method: Optional[Literal["pca", "tsne"]] = None

class CSVClusterRequest(BaseModel):
    algorithm: Literal["kmeans", "dbscan", "hdbscan", "gmm"]
    algorithm_params: dict
    reduction_method: Optional[Literal["pca", "tsne"]] = None

class ClusterResponse(BaseModel):
    points: List[List[float]]
    labels: List[int]
    centers: Optional[List[List[float]]] = None
    metrics: dict
    n_clusters_found: int
    n_noise: int = 0

# ============================================================================
# Data Generation
# ============================================================================

def generate_synthetic_data(params: SyntheticDataParams) -> np.ndarray:
    """Generate synthetic clustered data with noise."""
    n_samples = params.n_clusters * params.density
    
    # Generate base clusters
    X, _ = make_blobs(
        n_samples=n_samples,
        n_features=params.dimensionality,
        centers=params.n_clusters,
        cluster_std=params.spread,
        random_state=params.random_state
    )
    
    # Add noise points
    if params.noise > 0:
        n_noise = int(n_samples * params.noise)
        noise_points = np.random.RandomState(params.random_state).uniform(
            X.min(axis=0), 
            X.max(axis=0), 
            size=(n_noise, params.dimensionality)
        )
        X = np.vstack([X, noise_points])
    
    return X

# ============================================================================
# Dimensionality Reduction
# ============================================================================

def reduce_dimensions(X: np.ndarray, method: str = "pca") -> np.ndarray:
    """Reduce high-dimensional data to 2D for visualization."""
    if X.shape[1] == 2:
        return X
    
    if method == "pca":
        reducer = PCA(n_components=2, random_state=42)
    elif method == "tsne":
        reducer = TSNE(n_components=2, random_state=42, perplexity=min(30, X.shape[0] - 1))
    else:
        raise ValueError(f"Unknown reduction method: {method}")
    
    return reducer.fit_transform(X)

# ============================================================================
# Clustering Algorithms
# ============================================================================

def cluster_kmeans(X: np.ndarray, params: KMeansParams) -> tuple:
    """Perform K-Means clustering."""
    model = KMeans(
        n_clusters=params.n_clusters,
        max_iter=params.max_iter,
        n_init=params.n_init,
        random_state=42
    )
    labels = model.fit_predict(X)
    centers = model.cluster_centers_
    return labels, centers

def cluster_dbscan(X: np.ndarray, params: DBSCANParams) -> tuple:
    """Perform DBSCAN clustering."""
    model = DBSCAN(eps=params.eps, min_samples=params.min_samples)
    labels = model.fit_predict(X)
    
    # Calculate centers for non-noise clusters
    unique_labels = set(labels)
    if -1 in unique_labels:
        unique_labels.remove(-1)
    
    centers = []
    for label in sorted(unique_labels):
        cluster_points = X[labels == label]
        centers.append(cluster_points.mean(axis=0).tolist())
    
    return labels, centers if centers else None

def cluster_hdbscan(X: np.ndarray, params: HDBSCANParams) -> tuple:
    """Perform HDBSCAN clustering."""
    model = hdbscan.HDBSCAN(
        min_cluster_size=params.min_cluster_size,
        min_samples=params.min_samples
    )
    labels = model.fit_predict(X)
    
    # Calculate centers for non-noise clusters
    unique_labels = set(labels)
    if -1 in unique_labels:
        unique_labels.remove(-1)
    
    centers = []
    for label in sorted(unique_labels):
        cluster_points = X[labels == label]
        centers.append(cluster_points.mean(axis=0).tolist())
    
    return labels, centers if centers else None

def cluster_gmm(X: np.ndarray, params: GMMParams) -> tuple:
    """Perform Gaussian Mixture Model clustering."""
    model = GaussianMixture(
        n_components=params.n_components,
        covariance_type=params.covariance_type,
        random_state=42
    )
    labels = model.fit_predict(X)
    centers = model.means_
    return labels, centers

# ============================================================================
# Evaluation Metrics
# ============================================================================

def calculate_metrics(X: np.ndarray, labels: np.ndarray) -> dict:
    """Calculate clustering evaluation metrics."""
    unique_labels = set(labels)
    n_clusters = len(unique_labels) - (1 if -1 in unique_labels else 0)
    n_noise = list(labels).count(-1) if -1 in labels else 0
    
    metrics = {
        "n_clusters": n_clusters,
        "n_noise": n_noise,
        "n_points": len(labels)
    }
    
    # Only calculate metrics if we have valid clusters
    if n_clusters > 1 and len(set(labels)) > 1:
        # Filter out noise points for metric calculation
        mask = labels != -1
        if mask.sum() > 1:
            try:
                metrics["silhouette_score"] = float(silhouette_score(X[mask], labels[mask]))
                metrics["davies_bouldin_score"] = float(davies_bouldin_score(X[mask], labels[mask]))
                metrics["calinski_harabasz_score"] = float(calinski_harabasz_score(X[mask], labels[mask]))
            except Exception as e:
                metrics["error"] = str(e)
    else:
        metrics["error"] = "Insufficient clusters for metric calculation"
    
    return metrics

# ============================================================================
# API Endpoints
# ============================================================================

@app.get("/")
async def root():
    """Health check endpoint."""
    return {"status": "healthy", "service": "Clustering Sandbox API"}

@app.post("/cluster", response_model=ClusterResponse)
async def cluster_data(request: ClusterRequest):
    """
    Perform clustering on synthetic data.
    
    - Generates synthetic data based on parameters
    - Applies selected clustering algorithm
    - Reduces to 2D if needed for visualization
    - Returns clustered points with metrics
    """
    try:
        # Generate data
        X = generate_synthetic_data(request.data_params)
        
        # Normalize data
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        # Apply clustering algorithm
        if request.algorithm == "kmeans":
            params = KMeansParams(**request.algorithm_params)
            labels, centers = cluster_kmeans(X_scaled, params)
        elif request.algorithm == "dbscan":
            params = DBSCANParams(**request.algorithm_params)
            labels, centers = cluster_dbscan(X_scaled, params)
        elif request.algorithm == "hdbscan":
            params = HDBSCANParams(**request.algorithm_params)
            labels, centers = cluster_hdbscan(X_scaled, params)
        elif request.algorithm == "gmm":
            params = GMMParams(**request.algorithm_params)
            labels, centers = cluster_gmm(X_scaled, params)
        else:
            raise HTTPException(status_code=400, detail="Invalid algorithm")
        
        # Calculate metrics
        metrics = calculate_metrics(X_scaled, labels)
        
        # Reduce dimensions for visualization if needed
        X_viz = X_scaled
        centers_viz = centers
        if request.reduction_method and X_scaled.shape[1] > 2:
            X_viz = reduce_dimensions(X_scaled, request.reduction_method)
            if centers is not None:
                centers_viz = reduce_dimensions(np.array(centers), request.reduction_method)
        
        # Prepare response
        return ClusterResponse(
            points=X_viz.tolist(),
            labels=labels.tolist(),
            centers=centers_viz.tolist() if centers_viz is not None else None,
            metrics=metrics,
            n_clusters_found=metrics["n_clusters"],
            n_noise=metrics["n_noise"]
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/cluster-csv", response_model=ClusterResponse)
async def cluster_csv(
    file: UploadFile = File(...),
    algorithm: str = "kmeans",
    algorithm_params: str = "{}",
    reduction_method: Optional[str] = None
):
    """
    Perform clustering on uploaded CSV data.
    
    - Accepts CSV file with numeric columns
    - Applies selected clustering algorithm
    - Reduces to 2D if needed for visualization
    - Returns clustered points with metrics
    """
    try:
        # Read CSV
        contents = await file.read()
        df = pd.read_csv(io.BytesIO(contents))
        
        # Select numeric columns
        numeric_cols = df.select_dtypes(include=[np.number]).columns
        if len(numeric_cols) == 0:
            raise HTTPException(status_code=400, detail="No numeric columns found in CSV")
        
        X = df[numeric_cols].values
        
        # Handle missing values
        if np.isnan(X).any():
            X = pd.DataFrame(X).fillna(pd.DataFrame(X).mean()).values
        
        # Normalize data
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        # Parse algorithm parameters
        params_dict = json.loads(algorithm_params)
        
        # Apply clustering algorithm
        if algorithm == "kmeans":
            params = KMeansParams(**params_dict)
            labels, centers = cluster_kmeans(X_scaled, params)
        elif algorithm == "dbscan":
            params = DBSCANParams(**params_dict)
            labels, centers = cluster_dbscan(X_scaled, params)
        elif algorithm == "hdbscan":
            params = HDBSCANParams(**params_dict)
            labels, centers = cluster_hdbscan(X_scaled, params)
        elif algorithm == "gmm":
            params = GMMParams(**params_dict)
            labels, centers = cluster_gmm(X_scaled, params)
        else:
            raise HTTPException(status_code=400, detail="Invalid algorithm")
        
        # Calculate metrics
        metrics = calculate_metrics(X_scaled, labels)
        
        # Reduce dimensions for visualization if needed
        X_viz = X_scaled
        centers_viz = centers
        if reduction_method and X_scaled.shape[1] > 2:
            X_viz = reduce_dimensions(X_scaled, reduction_method)
            if centers is not None:
                centers_viz = reduce_dimensions(np.array(centers), reduction_method)
        elif X_scaled.shape[1] > 2:
            # Auto-reduce if more than 2D
            X_viz = reduce_dimensions(X_scaled, "pca")
            if centers is not None:
                centers_viz = reduce_dimensions(np.array(centers), "pca")
        
        # Prepare response
        return ClusterResponse(
            points=X_viz[:, :2].tolist() if X_viz.shape[1] > 2 else X_viz.tolist(),
            labels=labels.tolist(),
            centers=centers_viz[:, :2].tolist() if centers_viz is not None and centers_viz.shape[1] > 2 else (centers_viz.tolist() if centers_viz is not None else None),
            metrics=metrics,
            n_clusters_found=metrics["n_clusters"],
            n_noise=metrics["n_noise"]
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/algorithms")
async def get_algorithms():
    """Get information about available algorithms and their parameters."""
    return {
        "kmeans": {
            "name": "K-Means",
            "description": "Partitions data into K clusters by minimizing within-cluster variance",
            "parameters": {
                "n_clusters": {"type": "int", "min": 2, "max": 10, "default": 3},
                "max_iter": {"type": "int", "min": 10, "max": 1000, "default": 300},
                "n_init": {"type": "int", "min": 1, "max": 50, "default": 10}
            }
        },
        "dbscan": {
            "name": "DBSCAN",
            "description": "Density-based clustering that finds core samples in high-density regions",
            "parameters": {
                "eps": {"type": "float", "min": 0.01, "max": 5.0, "default": 0.5},
                "min_samples": {"type": "int", "min": 1, "max": 50, "default": 5}
            }
        },
        "hdbscan": {
            "name": "HDBSCAN",
            "description": "Hierarchical density-based clustering for varying density clusters",
            "parameters": {
                "min_cluster_size": {"type": "int", "min": 2, "max": 100, "default": 5},
                "min_samples": {"type": "int", "min": 1, "max": 50, "default": 5}
            }
        },
        "gmm": {
            "name": "Gaussian Mixture Model",
            "description": "Probabilistic model assuming data comes from a mixture of Gaussians",
            "parameters": {
                "n_components": {"type": "int", "min": 2, "max": 10, "default": 3},
                "covariance_type": {"type": "select", "options": ["full", "tied", "diag", "spherical"], "default": "full"}
            }
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
