export type AlgorithmType = 'kmeans' | 'dbscan' | 'hdbscan' | 'gmm';

export interface SyntheticDataParams {
  n_clusters: number;
  spread: number;
  density: number;
  noise: number;
  dimensionality: number;
  random_state: number;
}

export interface KMeansParams {
  n_clusters: number;
  max_iter: number;
  n_init: number;
}

export interface DBSCANParams {
  eps: number;
  min_samples: number;
}

export interface HDBSCANParams {
  min_cluster_size: number;
  min_samples: number;
}

export interface GMMParams {
  n_components: number;
  covariance_type: 'full' | 'tied' | 'diag' | 'spherical';
}

export interface AlgorithmParams {
  kmeans: KMeansParams;
  dbscan: DBSCANParams;
  hdbscan: HDBSCANParams;
  gmm: GMMParams;
}

export interface ClusterRequest {
  data_params: SyntheticDataParams;
  algorithm: AlgorithmType;
  algorithm_params: KMeansParams | DBSCANParams | HDBSCANParams | GMMParams;
  reduction_method?: 'pca' | 'tsne' | null;
}

export interface ClusterData {
  points: number[][];
  labels: number[];
  centers: number[][] | null;
  metrics: {
    n_clusters: number;
    n_noise: number;
    n_points: number;
    silhouette_score?: number;
    davies_bouldin_score?: number;
    calinski_harabasz_score?: number;
    error?: string;
  };
  n_clusters_found: number;
  n_noise: number;
}
