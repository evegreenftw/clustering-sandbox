# Clustering Sandbox

An interactive web application for exploring and comparing clustering algorithms with real-time visualization and parameter tuning.

![Clustering Sandbox](https://img.shields.io/badge/status-production-green)
![Next.js](https://img.shields.io/badge/next.js-14-black)
![FastAPI](https://img.shields.io/badge/fastapi-0.109-009688)
![TypeScript](https://img.shields.io/badge/typescript-5.0-blue)
![Python](https://img.shields.io/badge/python-3.11-yellow)

## Features

- **4 Clustering Algorithms**: K-Means, DBSCAN, HDBSCAN, Gaussian Mixture Models
- **Synthetic Data Generation**: Control cluster count, spread, density, noise, and dimensionality
- **CSV Upload**: Analyze your own datasets
- **Real-time Parameter Tuning**: See instant visual updates as you adjust parameters
- **Evaluation Metrics**: Silhouette score, Davies-Bouldin index, Calinski-Harabasz index
- **Dimensionality Reduction**: PCA and t-SNE for high-dimensional data visualization
- **Interactive Visualizations**: Powered by Plotly.js
- **Modern UI**: Built with Next.js 14 and Tailwind CSS

## Demo

Visit the live application at: [clustering-sandbox.vercel.app](#) *(deploy to get URL)*

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Python 3.11+
- Docker (optional, for containerized deployment)

### Local Development

#### Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

#### Frontend Setup

```bash
cd frontend
npm install
cp .env.local.example .env.local
# Edit .env.local to set NEXT_PUBLIC_API_URL=http://localhost:8000
npm run dev
```

The application will be available at `http://localhost:3000`

### Docker Deployment

#### Backend

```bash
cd backend
docker build -t clustering-sandbox-backend .
docker run -p 8000:8000 clustering-sandbox-backend
```

#### Frontend

```bash
cd frontend
docker build -t clustering-sandbox-frontend .
docker run -p 3000:3000 clustering-sandbox-frontend
```

### Docker Compose (Full Stack)

```bash
docker-compose up
```

Visit `http://localhost:3000` to use the application.

## Architecture

### Tech Stack

**Frontend**
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Plotly.js for interactive visualizations
- Axios for API calls

**Backend**
- FastAPI (Python)
- scikit-learn for K-Means, DBSCAN, GMM
- HDBSCAN library
- pandas & numpy for data processing
- pydantic for data validation

### Project Structure

```
clustering-sandbox/
├── frontend/              # Next.js application
│   ├── app/              # App router pages
│   ├── components/       # React components
│   ├── lib/              # API utilities
│   ├── types/            # TypeScript types
│   └── public/           # Static assets
├── backend/              # FastAPI application
│   ├── main.py          # API endpoints and ML logic
│   ├── requirements.txt # Python dependencies
│   └── Dockerfile       # Backend container
├── docker-compose.yml   # Full stack deployment
└── README.md           # This file
```

## API Documentation

Once the backend is running, visit `http://localhost:8000/docs` for interactive API documentation (Swagger UI).

### Key Endpoints

- `POST /cluster` - Cluster synthetic data
- `POST /cluster-csv` - Cluster uploaded CSV data
- `GET /algorithms` - Get algorithm information and parameters

## Algorithms

### K-Means
Partitions data into K clusters by minimizing within-cluster variance.
- **Parameters**: n_clusters, max_iter, n_init

### DBSCAN
Density-based clustering that finds core samples in high-density regions.
- **Parameters**: eps (neighborhood radius), min_samples

### HDBSCAN
Hierarchical density-based clustering for varying density clusters.
- **Parameters**: min_cluster_size, min_samples

### Gaussian Mixture Models (GMM)
Probabilistic model assuming data comes from a mixture of Gaussians.
- **Parameters**: n_components, covariance_type

## Deployment

### Vercel (Frontend)

```bash
cd frontend
vercel deploy
```

Set environment variable: `NEXT_PUBLIC_API_URL=<your-backend-url>`

### Railway/Render (Backend)

1. Connect your GitHub repository
2. Set build command: `pip install -r requirements.txt`
3. Set start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

## Usage Tips

1. **Start Simple**: Begin with 2D data to understand how each algorithm works
2. **Experiment**: Try different spreads and noise levels to see algorithm behavior
3. **High Dimensions**: Use dimensionality reduction (PCA/t-SNE) for >2D data
4. **Compare**: Run the same data through all 4 algorithms to see differences
5. **Metrics Matter**: Use evaluation metrics to quantify clustering quality

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- ML powered by [scikit-learn](https://scikit-learn.org/)
- UI styled with [Tailwind CSS](https://tailwindcss.com/)
- Visualizations by [Plotly.js](https://plotly.com/javascript/)

---

**Author**: Tyler Green  
**Repository**: [github.com/evegreenftw/clustering-sandbox](https://github.com/evegreenftw/clustering-sandbox)
