interface MetricsDisplayProps {
  metrics: {
    n_clusters: number;
    n_noise: number;
    n_points: number;
    silhouette_score?: number;
    davies_bouldin_score?: number;
    calinski_harabasz_score?: number;
    error?: string;
  };
}

export default function MetricsDisplay({ metrics }: MetricsDisplayProps) {
  const getScoreColor = (score: number, metricType: 'silhouette' | 'davies' | 'calinski') => {
    if (metricType === 'silhouette') {
      // Higher is better (0 to 1)
      if (score > 0.7) return 'text-green-700 bg-green-50';
      if (score > 0.5) return 'text-yellow-700 bg-yellow-50';
      return 'text-red-700 bg-red-50';
    } else if (metricType === 'davies') {
      // Lower is better (0+)
      if (score < 0.5) return 'text-green-700 bg-green-50';
      if (score < 1.0) return 'text-yellow-700 bg-yellow-50';
      return 'text-red-700 bg-red-50';
    } else {
      // Calinski: Higher is better (no fixed range)
      if (score > 500) return 'text-green-700 bg-green-50';
      if (score > 200) return 'text-yellow-700 bg-yellow-50';
      return 'text-red-700 bg-red-50';
    }
  };

  const getScoreLabel = (score: number, metricType: 'silhouette' | 'davies' | 'calinski') => {
    if (metricType === 'silhouette') {
      if (score > 0.7) return '✓ Excellent';
      if (score > 0.5) return '○ Good';
      return '✗ Poor';
    } else if (metricType === 'davies') {
      if (score < 0.5) return '✓ Excellent';
      if (score < 1.0) return '○ Good';
      return '✗ Poor';
    } else {
      if (score > 500) return '✓ Excellent';
      if (score > 200) return '○ Good';
      return '✗ Poor';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Evaluation Metrics</h2>
      
      {/* Basic Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <div className="text-3xl font-bold text-blue-700">{metrics.n_clusters}</div>
          <div className="text-sm text-gray-600 mt-1">Clusters Found</div>
        </div>
        <div className="text-center p-4 bg-purple-50 rounded-lg">
          <div className="text-3xl font-bold text-purple-700">{metrics.n_points}</div>
          <div className="text-sm text-gray-600 mt-1">Total Points</div>
        </div>
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <div className="text-3xl font-bold text-gray-700">{metrics.n_noise}</div>
          <div className="text-sm text-gray-600 mt-1">Noise Points</div>
        </div>
      </div>

      {/* Quality Metrics */}
      {!metrics.error ? (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Quality Scores</h3>
          
          {/* Silhouette Score */}
          {metrics.silhouette_score !== undefined && (
            <div className={`p-4 rounded-lg border-2 ${getScoreColor(metrics.silhouette_score, 'silhouette')}`}>
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-semibold">Silhouette Score</div>
                  <div className="text-sm opacity-80">Measures cluster separation (higher is better)</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{metrics.silhouette_score.toFixed(3)}</div>
                  <div className="text-sm font-medium">{getScoreLabel(metrics.silhouette_score, 'silhouette')}</div>
                </div>
              </div>
              <div className="mt-2 bg-white bg-opacity-50 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-current"
                  style={{ width: `${Math.max(0, Math.min(100, metrics.silhouette_score * 100))}%` }}
                />
              </div>
            </div>
          )}

          {/* Davies-Bouldin Index */}
          {metrics.davies_bouldin_score !== undefined && (
            <div className={`p-4 rounded-lg border-2 ${getScoreColor(metrics.davies_bouldin_score, 'davies')}`}>
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-semibold">Davies-Bouldin Index</div>
                  <div className="text-sm opacity-80">Average similarity ratio (lower is better)</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{metrics.davies_bouldin_score.toFixed(3)}</div>
                  <div className="text-sm font-medium">{getScoreLabel(metrics.davies_bouldin_score, 'davies')}</div>
                </div>
              </div>
              <div className="mt-2 bg-white bg-opacity-50 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-current"
                  style={{ width: `${Math.max(0, Math.min(100, (2 - metrics.davies_bouldin_score) * 50))}%` }}
                />
              </div>
            </div>
          )}

          {/* Calinski-Harabasz Index */}
          {metrics.calinski_harabasz_score !== undefined && (
            <div className={`p-4 rounded-lg border-2 ${getScoreColor(metrics.calinski_harabasz_score, 'calinski')}`}>
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-semibold">Calinski-Harabasz Index</div>
                  <div className="text-sm opacity-80">Variance ratio (higher is better)</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{metrics.calinski_harabasz_score.toFixed(1)}</div>
                  <div className="text-sm font-medium">{getScoreLabel(metrics.calinski_harabasz_score, 'calinski')}</div>
                </div>
              </div>
              <div className="mt-2 bg-white bg-opacity-50 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-current"
                  style={{ width: `${Math.max(0, Math.min(100, metrics.calinski_harabasz_score / 10))}%` }}
                />
              </div>
            </div>
          )}

          {/* Info Box */}
          <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>💡 Interpreting the Metrics:</strong>
            </p>
            <ul className="text-xs text-gray-600 mt-2 space-y-1 ml-4">
              <li>• <strong>Silhouette:</strong> -1 to 1, where 1 means perfect clusters</li>
              <li>• <strong>Davies-Bouldin:</strong> 0+, where 0 means perfect separation</li>
              <li>• <strong>Calinski-Harabasz:</strong> No upper bound, higher values indicate better clustering</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">{metrics.error}</p>
        </div>
      )}
    </div>
  );
}
