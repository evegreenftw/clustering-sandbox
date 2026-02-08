# Example Datasets

This directory contains sample CSV files for testing the Clustering Sandbox application.

## Available Datasets

### iris.csv
- **Description**: Classic Iris flower dataset (sample)
- **Features**: 4 numeric columns (sepal length, sepal width, petal length, petal width)
- **Samples**: 15 data points
- **Best Algorithms**: K-Means (3 clusters), GMM

### How to Use

1. Open Clustering Sandbox at http://localhost:3000
2. Click "Upload CSV" (future feature) or copy-paste data
3. Select features to cluster
4. Choose an algorithm
5. Adjust parameters and view results

## Creating Your Own Datasets

CSV files should:
- Have numeric columns for clustering
- Include a header row with column names
- Use comma as delimiter
- Handle missing values appropriately

Example format:
```csv
feature1,feature2,feature3
1.2,3.4,5.6
2.3,4.5,6.7
3.4,5.6,7.8
```

## Recommended Test Scenarios

### Scenario 1: Well-Separated Clusters
```csv
x,y
1,1
1,2
2,1
10,10
10,11
11,10
```
Try: K-Means with 2 clusters

### Scenario 2: Noisy Data
```csv
x,y
1,1
1,2
2,1
5,5
10,10
10,11
11,10
```
Try: DBSCAN or HDBSCAN

### Scenario 3: Different Densities
```csv
x,y
1,1
1,1.1
1.1,1
1,1.2
10,10
10,15
15,10
```
Try: HDBSCAN
