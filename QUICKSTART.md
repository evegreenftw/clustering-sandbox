# Quick Start Guide

Get Clustering Sandbox running in 5 minutes.

## 🚀 Fastest Way: Docker Compose

```bash
# Clone the repository
git clone https://github.com/evegreenftw/clustering-sandbox.git
cd clustering-sandbox

# Start everything
docker-compose up

# Open in browser
open http://localhost:3000
```

That's it! The application is now running with both frontend and backend.

## 🔧 Local Development Setup

### Prerequisites
- **Node.js 18+** and npm
- **Python 3.11+** and pip
- **Git**

### Step 1: Clone Repository

```bash
git clone https://github.com/evegreenftw/clustering-sandbox.git
cd clustering-sandbox
```

### Step 2: Start Backend (Terminal 1)

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Start the API server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend is now running at `http://localhost:8000`  
View API docs at `http://localhost:8000/docs`

### Step 3: Start Frontend (Terminal 2)

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.local.example .env.local

# Start the dev server
npm run dev
```

Frontend is now running at `http://localhost:3000`

## 🎮 Try It Out

### Basic Flow

1. **Open the app** at http://localhost:3000
2. **Adjust data controls**:
   - Number of clusters: 3
   - Spread: 1.5 (medium separation)
   - Points per cluster: 100
   - Noise: 10%
3. **Select algorithm**: Try K-Means first
4. **Watch** the visualization update in real-time
5. **Tune parameters**: Adjust K-Means clusters to 4
6. **Check metrics**: See the quality scores update

### Compare Algorithms

1. Select **K-Means** → observe how it creates equal-sized clusters
2. Switch to **DBSCAN** → see how it handles noise better
3. Try **HDBSCAN** → works well with varying densities
4. Test **GMM** → probabilistic approach with elliptical clusters

### High-Dimensional Data

1. **Set dimensionality** to 10
2. **Choose reduction method**: PCA or t-SNE
3. **Watch** the 10D data reduced to 2D for visualization
4. **Compare** how different algorithms handle high dimensions

## 📊 Example Use Cases

### Use Case 1: Customer Segmentation
```
Clusters: 4-5
Spread: 1.5-2.0
Density: 100-200
Noise: 5-10%
Algorithm: K-Means or GMM
```

### Use Case 2: Anomaly Detection
```
Clusters: 2-3
Spread: 2.0+
Density: 50-100
Noise: 20-30%
Algorithm: DBSCAN or HDBSCAN
```

### Use Case 3: Image Segmentation
```
Clusters: 3-5
Spread: 1.0-1.5
Density: 200-500
Noise: 0-5%
Algorithm: K-Means
```

## 🔍 Understanding the Metrics

### Silhouette Score
- **Range**: -1 to 1
- **Good**: > 0.5
- **Great**: > 0.7
- **Interpretation**: How well separated are the clusters?

### Davies-Bouldin Index
- **Range**: 0 to ∞
- **Good**: < 1.0
- **Great**: < 0.5
- **Interpretation**: Lower is better (cluster overlap)

### Calinski-Harabasz Index
- **Range**: 0 to ∞
- **Good**: > 200
- **Great**: > 500
- **Interpretation**: Higher is better (cluster definition)

## 💡 Pro Tips

1. **Start with 2D data** to understand algorithm behavior visually
2. **Use K-Means** for well-separated, spherical clusters
3. **Use DBSCAN** when you have noise and don't know cluster count
4. **Use HDBSCAN** for varying density clusters
5. **Use GMM** for elliptical or overlapping clusters
6. **Match algorithm to data**: Not all algorithms work for all data!

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check Python version
python3 --version  # Should be 3.11+

# Try installing dependencies again
pip install -r requirements.txt --upgrade
```

### Frontend can't connect
```bash
# Verify backend is running
curl http://localhost:8000

# Check .env.local file
cat frontend/.env.local  # Should have NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Port already in use
```bash
# Backend (port 8000)
lsof -ti:8000 | xargs kill -9

# Frontend (port 3000)
lsof -ti:3000 | xargs kill -9
```

## 📚 Next Steps

- Read the [full README](README.md) for detailed documentation
- Check out [DEPLOYMENT.md](DEPLOYMENT.md) for production setup
- See [CONTRIBUTING.md](CONTRIBUTING.md) to contribute
- Explore [PRODUCT_SPEC.md](PRODUCT_SPEC.md) for product details

## 🆘 Need Help?

- Open an issue: https://github.com/evegreenftw/clustering-sandbox/issues
- Email: eve@evegreenftw.com

Happy clustering! 🎯
