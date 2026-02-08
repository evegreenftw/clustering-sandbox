# Deployment Guide

This guide covers multiple deployment options for the Clustering Sandbox application.

## Option 1: Docker Compose (Recommended for Full Stack)

### Prerequisites
- Docker and Docker Compose installed
- 4GB+ RAM available

### Steps

1. Clone the repository:
```bash
git clone https://github.com/evegreenftw/clustering-sandbox.git
cd clustering-sandbox
```

2. Build and run:
```bash
docker-compose up --build
```

3. Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Production Configuration

Edit `docker-compose.yml` to set production environment variables:
- Add CORS origins for the backend
- Configure API URL for the frontend
- Set up health checks and restart policies

## Option 2: Vercel (Frontend) + Railway (Backend)

### Backend on Railway

1. Create a new project on [Railway](https://railway.app/)
2. Connect your GitHub repository
3. Select the `backend` directory as the root
4. Railway will auto-detect the Python app
5. Set build command: `pip install -r requirements.txt`
6. Set start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
7. Deploy and note the URL (e.g., `https://clustering-sandbox-backend.railway.app`)

### Frontend on Vercel

1. Create a new project on [Vercel](https://vercel.com/)
2. Connect your GitHub repository
3. Set the root directory to `frontend`
4. Add environment variable:
   - `NEXT_PUBLIC_API_URL`: Your Railway backend URL
5. Deploy

Vercel will automatically:
- Install dependencies
- Build the Next.js app
- Deploy with CDN
- Set up automatic deployments on push

## Option 3: AWS (Production)

### Backend on AWS ECS/Fargate

1. Build and push Docker image to ECR:
```bash
cd backend
aws ecr create-repository --repository-name clustering-sandbox-backend
docker build -t clustering-sandbox-backend .
docker tag clustering-sandbox-backend:latest <ecr-url>/clustering-sandbox-backend:latest
docker push <ecr-url>/clustering-sandbox-backend:latest
```

2. Create ECS service:
- Use Fargate for serverless containers
- Configure ALB with health checks
- Set environment variables
- Enable auto-scaling based on CPU/memory

### Frontend on AWS Amplify or S3+CloudFront

**Option A: Amplify**
1. Connect GitHub repository
2. Set build settings for Next.js
3. Configure environment variables
4. Deploy

**Option B: Static Export to S3**
1. Add to `next.config.ts`:
```typescript
const nextConfig = {
  output: 'export',
  // ... other config
};
```

2. Build and export:
```bash
npm run build
```

3. Upload to S3 and configure CloudFront distribution

## Option 4: Kubernetes

### Prerequisites
- Kubernetes cluster (EKS, GKE, AKS, or local)
- kubectl configured
- Docker images built and pushed to a registry

### Deploy Backend

```yaml
# backend-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: clustering-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: clustering-backend
  template:
    metadata:
      labels:
        app: clustering-backend
    spec:
      containers:
      - name: backend
        image: your-registry/clustering-sandbox-backend:latest
        ports:
        - containerPort: 8000
        resources:
          requests:
            memory: "512Mi"
            cpu: "500m"
          limits:
            memory: "1Gi"
            cpu: "1000m"
---
apiVersion: v1
kind: Service
metadata:
  name: clustering-backend
spec:
  selector:
    app: clustering-backend
  ports:
  - port: 8000
    targetPort: 8000
  type: LoadBalancer
```

### Deploy Frontend

```yaml
# frontend-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: clustering-frontend
spec:
  replicas: 2
  selector:
    matchLabels:
      app: clustering-frontend
  template:
    metadata:
      labels:
        app: clustering-frontend
    spec:
      containers:
      - name: frontend
        image: your-registry/clustering-sandbox-frontend:latest
        ports:
        - containerPort: 3000
        env:
        - name: NEXT_PUBLIC_API_URL
          value: "http://clustering-backend:8000"
---
apiVersion: v1
kind: Service
metadata:
  name: clustering-frontend
spec:
  selector:
    app: clustering-frontend
  ports:
  - port: 80
    targetPort: 3000
  type: LoadBalancer
```

Apply:
```bash
kubectl apply -f backend-deployment.yaml
kubectl apply -f frontend-deployment.yaml
```

## Environment Variables

### Backend
- No required environment variables
- Optional: Configure CORS origins in production

### Frontend
- `NEXT_PUBLIC_API_URL`: Backend API URL (required)

## Health Checks

### Backend
- Endpoint: `GET /`
- Expected: `200 OK` with `{"status": "healthy"}`

### Frontend
- Endpoint: `GET /` (any page)
- Expected: `200 OK` with HTML

## Monitoring

### Recommended Metrics
- Request rate and latency
- Memory usage (Python can be memory-intensive with ML)
- CPU usage during clustering operations
- Error rates
- API endpoint performance

### Tools
- Prometheus + Grafana
- CloudWatch (AWS)
- Datadog
- New Relic

## Scaling Considerations

### Backend
- CPU-intensive operations (clustering algorithms)
- Memory scales with dataset size
- Consider horizontal scaling for multiple concurrent requests
- Implement request queuing for large datasets

### Frontend
- Lightweight, can handle many concurrent users
- CDN distribution recommended
- Next.js edge functions for optimal performance

## Security

### Production Checklist
- [ ] Configure CORS with specific origins
- [ ] Enable HTTPS (TLS certificates)
- [ ] Rate limiting on API endpoints
- [ ] Input validation for CSV uploads
- [ ] File size limits (prevent DoS)
- [ ] Remove development endpoints
- [ ] Set secure headers
- [ ] Regular dependency updates

## Cost Optimization

### Free Tier Options
- **Vercel**: Free for personal projects
- **Railway**: $5/month credit
- **Render**: Free tier available
- **Heroku**: Eco dynos at $5/month

### Estimated Costs (Production)
- **Railway**: ~$10-20/month (backend)
- **Vercel**: Free to $20/month
- **AWS ECS**: ~$30-50/month with load balancing
- **AWS Amplify**: ~$5-15/month

## Troubleshooting

### Backend won't start
- Check Python version (3.11+)
- Verify all dependencies installed
- Check port 8000 availability
- Review logs for import errors

### Frontend can't connect to backend
- Verify `NEXT_PUBLIC_API_URL` is set correctly
- Check CORS configuration
- Ensure backend is running and accessible
- Check network/firewall rules

### Clustering performance issues
- Reduce dataset size
- Adjust algorithm parameters
- Consider caching results
- Implement background job processing

## Support

For issues or questions:
- GitHub Issues: https://github.com/evegreenftw/clustering-sandbox/issues
- Email: eve@evegreenftw.com
