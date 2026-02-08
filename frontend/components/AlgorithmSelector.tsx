import { AlgorithmType, AlgorithmParams } from '@/types';

interface AlgorithmSelectorProps {
  selectedAlgorithm: AlgorithmType;
  onAlgorithmChange: (algorithm: AlgorithmType) => void;
  algorithmParams: AlgorithmParams;
  onParamsChange: (params: AlgorithmParams) => void;
}

export default function AlgorithmSelector({
  selectedAlgorithm,
  onAlgorithmChange,
  algorithmParams,
  onParamsChange,
}: AlgorithmSelectorProps) {
  const algorithms = [
    { id: 'kmeans', name: 'K-Means', description: 'Partition into K clusters' },
    { id: 'dbscan', name: 'DBSCAN', description: 'Density-based clustering' },
    { id: 'hdbscan', name: 'HDBSCAN', description: 'Hierarchical density-based' },
    { id: 'gmm', name: 'GMM', description: 'Gaussian mixture model' },
  ];

  const updateAlgorithmParam = (algorithm: AlgorithmType, key: string, value: any) => {
    onParamsChange({
      ...algorithmParams,
      [algorithm]: {
        ...algorithmParams[algorithm],
        [key]: value,
      },
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Algorithm</h2>
      
      {/* Algorithm Selection */}
      <div className="space-y-2 mb-6">
        {algorithms.map((algo) => (
          <button
            key={algo.id}
            onClick={() => onAlgorithmChange(algo.id as AlgorithmType)}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
              selectedAlgorithm === algo.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <div className="font-semibold">{algo.name}</div>
            <div className={`text-sm ${selectedAlgorithm === algo.id ? 'text-blue-100' : 'text-gray-500'}`}>
              {algo.description}
            </div>
          </button>
        ))}
      </div>

      {/* Algorithm Parameters */}
      <div className="border-t pt-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Parameters</h3>
        
        {/* K-Means Parameters */}
        {selectedAlgorithm === 'kmeans' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Clusters: {algorithmParams.kmeans.n_clusters}
              </label>
              <input
                type="range"
                min="2"
                max="10"
                value={algorithmParams.kmeans.n_clusters}
                onChange={(e) => updateAlgorithmParam('kmeans', 'n_clusters', parseInt(e.target.value))}
                className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Iterations: {algorithmParams.kmeans.max_iter}
              </label>
              <input
                type="range"
                min="10"
                max="1000"
                step="10"
                value={algorithmParams.kmeans.max_iter}
                onChange={(e) => updateAlgorithmParam('kmeans', 'max_iter', parseInt(e.target.value))}
                className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Initializations: {algorithmParams.kmeans.n_init}
              </label>
              <input
                type="range"
                min="1"
                max="50"
                value={algorithmParams.kmeans.n_init}
                onChange={(e) => updateAlgorithmParam('kmeans', 'n_init', parseInt(e.target.value))}
                className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* DBSCAN Parameters */}
        {selectedAlgorithm === 'dbscan' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Epsilon (eps): {algorithmParams.dbscan.eps.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.01"
                max="5.0"
                step="0.01"
                value={algorithmParams.dbscan.eps}
                onChange={(e) => updateAlgorithmParam('dbscan', 'eps', parseFloat(e.target.value))}
                className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
              />
              <p className="text-xs text-gray-500 mt-1">Maximum distance between points in a cluster</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Min Samples: {algorithmParams.dbscan.min_samples}
              </label>
              <input
                type="range"
                min="1"
                max="50"
                value={algorithmParams.dbscan.min_samples}
                onChange={(e) => updateAlgorithmParam('dbscan', 'min_samples', parseInt(e.target.value))}
                className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
              />
              <p className="text-xs text-gray-500 mt-1">Minimum points to form a dense region</p>
            </div>
          </div>
        )}

        {/* HDBSCAN Parameters */}
        {selectedAlgorithm === 'hdbscan' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Min Cluster Size: {algorithmParams.hdbscan.min_cluster_size}
              </label>
              <input
                type="range"
                min="2"
                max="100"
                value={algorithmParams.hdbscan.min_cluster_size}
                onChange={(e) => updateAlgorithmParam('hdbscan', 'min_cluster_size', parseInt(e.target.value))}
                className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
              />
              <p className="text-xs text-gray-500 mt-1">Smallest size grouping considered a cluster</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Min Samples: {algorithmParams.hdbscan.min_samples}
              </label>
              <input
                type="range"
                min="1"
                max="50"
                value={algorithmParams.hdbscan.min_samples}
                onChange={(e) => updateAlgorithmParam('hdbscan', 'min_samples', parseInt(e.target.value))}
                className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
              />
              <p className="text-xs text-gray-500 mt-1">Conservative measure of density</p>
            </div>
          </div>
        )}

        {/* GMM Parameters */}
        {selectedAlgorithm === 'gmm' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Components: {algorithmParams.gmm.n_components}
              </label>
              <input
                type="range"
                min="2"
                max="10"
                value={algorithmParams.gmm.n_components}
                onChange={(e) => updateAlgorithmParam('gmm', 'n_components', parseInt(e.target.value))}
                className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Covariance Type
              </label>
              <select
                value={algorithmParams.gmm.covariance_type}
                onChange={(e) => updateAlgorithmParam('gmm', 'covariance_type', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="full">Full</option>
                <option value="tied">Tied</option>
                <option value="diag">Diagonal</option>
                <option value="spherical">Spherical</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">Shape of the covariance matrices</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
