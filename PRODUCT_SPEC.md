# Clustering Sandbox - Product Specification

## Vision
An interactive web application for exploring and comparing clustering algorithms with real-time visualization and parameter tuning.

## User Flows

### Flow 1: Explore with Synthetic Data
1. User lands on app → sees default 2D scatter plot with K-Means clustering
2. Adjusts data controls (cluster count, spread, density, noise)
3. Data regenerates instantly with visual update
4. Switches between algorithms to see different results
5. Tunes hyperparameters for chosen algorithm
6. Views evaluation metrics to compare quality

### Flow 2: Analyze Custom Data
1. User clicks "Upload CSV"
2. Selects file with numeric columns
3. App displays column selection for features
4. Chooses dimensionality reduction if >2D
5. Compares algorithms side-by-side
6. Exports results

### Flow 3: Compare Algorithms
1. User enables "Comparison Mode"
2. Sees 4 panels: K-Means, DBSCAN, HDBSCAN, GMM
3. Adjusts shared parameters (data settings)
4. Tunes individual algorithm parameters
5. Compares metrics across all 4
6. Identifies best algorithm for dataset

## Core Features

### Data Generation
- **Synthetic Data Controls**
  - Cluster count: 2-10
  - Spread: 0.1-5.0 (cluster separation)
  - Density: 10-500 points per cluster
  - Noise: 0-50% outlier points
  - Dimensionality: 2-20 features
- **CSV Upload**
  - Drag-and-drop interface
  - Column type detection
  - Feature selection UI
  - Automatic normalization

### Algorithms
1. **K-Means**
   - Tunable: n_clusters, max_iter, n_init
2. **DBSCAN**
   - Tunable: eps, min_samples
3. **HDBSCAN**
   - Tunable: min_cluster_size, min_samples
4. **Gaussian Mixture Models**
   - Tunable: n_components, covariance_type

### Visualization
- **2D View**: Scatter plot with cluster colors
- **High-D Reduction**: PCA or t-SNE selection
- **Real-time Updates**: <100ms parameter changes
- **Interactive**: Hover for point details

### Evaluation Metrics
- Silhouette Score (higher = better separation)
- Davies-Bouldin Index (lower = better clustering)
- Calinski-Harabasz Index (higher = better defined clusters)
- Display with color-coded quality indicators

## Technical Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Visualization**: Plotly.js (interactive, performant)
- **UI Components**: shadcn/ui + Tailwind CSS
- **State**: React hooks + URL state for shareability

### Backend
- **Framework**: FastAPI (Python)
- **ML Libraries**: scikit-learn, hdbscan
- **Data**: pandas, numpy
- **API**: RESTful with CORS

### Deployment
- **Frontend**: Vercel (optimal Next.js hosting)
- **Backend**: Railway or Render (Python hosting)
- **Config**: Environment-based settings
- **Docker**: Multi-stage builds for both services

## Success Metrics
1. **Performance**: Algorithm execution <500ms for 1000 points
2. **UX**: Parameter changes update visualization <100ms
3. **Accessibility**: WCAG 2.1 AA compliant
4. **Education**: Clear metric explanations with tooltips

## Non-Functional Requirements
- Mobile-responsive (tablets+)
- No login required (public access)
- Shareable URLs with encoded parameters
- Export results as CSV/PNG

## Future Enhancements (V2)
- Additional algorithms (Spectral, Agglomerative)
- 3D visualization mode
- Algorithm recommendation engine
- Batch processing
