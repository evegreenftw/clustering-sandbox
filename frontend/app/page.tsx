'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import DataControls from '@/components/DataControls';
import AlgorithmSelector from '@/components/AlgorithmSelector';
import MetricsDisplay from '@/components/MetricsDisplay';
import { ClusterData, AlgorithmType, SyntheticDataParams, AlgorithmParams } from '@/types';
import { clusterData } from '@/lib/api';

// Dynamic import for Plotly to avoid SSR issues
const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clusterResult, setClusterResult] = useState<ClusterData | null>(null);
  
  // Data parameters
  const [dataParams, setDataParams] = useState<SyntheticDataParams>({
    n_clusters: 3,
    spread: 1.5,
    density: 100,
    noise: 0.0,
    dimensionality: 2,
    random_state: 42,
  });
  
  // Algorithm parameters
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<AlgorithmType>('kmeans');
  const [algorithmParams, setAlgorithmParams] = useState<AlgorithmParams>({
    kmeans: { n_clusters: 3, max_iter: 300, n_init: 10 },
    dbscan: { eps: 0.5, min_samples: 5 },
    hdbscan: { min_cluster_size: 5, min_samples: 5 },
    gmm: { n_components: 3, covariance_type: 'full' },
  });
  
  const [reductionMethod, setReductionMethod] = useState<'pca' | 'tsne' | null>(null);
  const [comparisonMode, setComparisonMode] = useState(false);

  // Fetch initial clustering
  useEffect(() => {
    performClustering();
  }, []);

  const performClustering = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await clusterData({
        data_params: dataParams,
        algorithm: selectedAlgorithm,
        algorithm_params: algorithmParams[selectedAlgorithm],
        reduction_method: reductionMethod,
      });
      
      setClusterResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  // Update clustering when parameters change
  useEffect(() => {
    if (!isLoading) {
      const timeoutId = setTimeout(() => {
        performClustering();
      }, 300); // Debounce for real-time updates
      
      return () => clearTimeout(timeoutId);
    }
  }, [dataParams, selectedAlgorithm, algorithmParams, reductionMethod]);

  // Prepare plot data
  const plotData = clusterResult ? [
    {
      x: clusterResult.points.map(p => p[0]),
      y: clusterResult.points.map(p => p[1]),
      mode: 'markers',
      type: 'scatter',
      marker: {
        color: clusterResult.labels.map(l => l === -1 ? '#gray' : l),
        colorscale: 'Viridis',
        size: 8,
        line: { color: 'white', width: 0.5 },
      },
      text: clusterResult.labels.map((l, i) => `Point ${i}<br>Cluster: ${l === -1 ? 'Noise' : l}`),
      hovertemplate: '%{text}<extra></extra>',
    } as any,
    // Add cluster centers if available
    ...(clusterResult.centers ? [{
      x: clusterResult.centers.map(c => c[0]),
      y: clusterResult.centers.map(c => c[1]),
      mode: 'markers',
      type: 'scatter',
      marker: {
        color: 'red',
        size: 15,
        symbol: 'x',
        line: { color: 'darkred', width: 2 },
      },
      name: 'Centers',
      hovertemplate: 'Cluster Center<extra></extra>',
    } as any] : [])
  ] : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-2">
            Clustering Sandbox
          </h1>
          <p className="text-xl text-gray-600">
            Explore and compare clustering algorithms in real-time
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel - Controls */}
          <div className="lg:col-span-1 space-y-6">
            <DataControls
              params={dataParams}
              onChange={setDataParams}
              reductionMethod={reductionMethod}
              onReductionChange={setReductionMethod}
            />
            
            <AlgorithmSelector
              selectedAlgorithm={selectedAlgorithm}
              onAlgorithmChange={setSelectedAlgorithm}
              algorithmParams={algorithmParams}
              onParamsChange={setAlgorithmParams}
            />
          </div>

          {/* Right Panel - Visualization and Metrics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Visualization */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900">
                  Visualization
                </h2>
                {isLoading && (
                  <div className="flex items-center text-blue-600">
                    <svg className="animate-spin h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Updating...</span>
                  </div>
                )}
              </div>
              
              {error ? (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
                  {error}
                </div>
              ) : (
                <div className="bg-gray-50 rounded-lg p-4" style={{ minHeight: '500px' }}>
                  {plotData.length > 0 && (
                    <Plot
                      data={plotData}
                      layout={{
                        autosize: true,
                        title: {
                          text: `${selectedAlgorithm.toUpperCase()} Clustering`,
                          font: { size: 18, family: 'Inter, sans-serif' }
                        },
                        xaxis: { title: 'Feature 1 (or PC1)' },
                        yaxis: { title: 'Feature 2 (or PC2)' },
                        hovermode: 'closest',
                        showlegend: true,
                        margin: { t: 50, r: 20, b: 50, l: 50 },
                        plot_bgcolor: '#f9fafb',
                        paper_bgcolor: '#f9fafb',
                      }}
                      config={{
                        responsive: true,
                        displayModeBar: true,
                        displaylogo: false,
                        toImageButtonOptions: {
                          format: 'png',
                          filename: 'clustering-result',
                          height: 800,
                          width: 1200,
                        }
                      }}
                      style={{ width: '100%', height: '500px' }}
                    />
                  )}
                </div>
              )}
            </div>

            {/* Metrics */}
            {clusterResult && (
              <MetricsDisplay metrics={clusterResult.metrics} />
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-600">
          <p className="text-sm">
            Built with Next.js, FastAPI, and scikit-learn
          </p>
          <p className="text-xs mt-2">
            Use the controls to adjust parameters and see real-time updates
          </p>
        </div>
      </div>
    </div>
  );
}
