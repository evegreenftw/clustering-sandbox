import { SyntheticDataParams } from '@/types';

interface DataControlsProps {
  params: SyntheticDataParams;
  onChange: (params: SyntheticDataParams) => void;
  reductionMethod: 'pca' | 'tsne' | null;
  onReductionChange: (method: 'pca' | 'tsne' | null) => void;
}

export default function DataControls({
  params,
  onChange,
  reductionMethod,
  onReductionChange,
}: DataControlsProps) {
  const updateParam = (key: keyof SyntheticDataParams, value: number) => {
    onChange({ ...params, [key]: value });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Controls</h2>
      
      <div className="space-y-4">
        {/* Number of Clusters */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Number of Clusters: {params.n_clusters}
          </label>
          <input
            type="range"
            min="2"
            max="10"
            value={params.n_clusters}
            onChange={(e) => updateParam('n_clusters', parseInt(e.target.value))}
            className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>2</span>
            <span>10</span>
          </div>
        </div>

        {/* Spread */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cluster Spread: {params.spread.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.1"
            max="5.0"
            step="0.1"
            value={params.spread}
            onChange={(e) => updateParam('spread', parseFloat(e.target.value))}
            className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0.1 (tight)</span>
            <span>5.0 (loose)</span>
          </div>
        </div>

        {/* Density */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Points per Cluster: {params.density}
          </label>
          <input
            type="range"
            min="10"
            max="500"
            step="10"
            value={params.density}
            onChange={(e) => updateParam('density', parseInt(e.target.value))}
            className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>10</span>
            <span>500</span>
          </div>
        </div>

        {/* Noise */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Noise Ratio: {(params.noise * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0"
            max="0.5"
            step="0.05"
            value={params.noise}
            onChange={(e) => updateParam('noise', parseFloat(e.target.value))}
            className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0%</span>
            <span>50%</span>
          </div>
        </div>

        {/* Dimensionality */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Dimensionality: {params.dimensionality}D
          </label>
          <input
            type="range"
            min="2"
            max="20"
            value={params.dimensionality}
            onChange={(e) => updateParam('dimensionality', parseInt(e.target.value))}
            className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>2D</span>
            <span>20D</span>
          </div>
        </div>

        {/* Dimensionality Reduction (shown only if dimensionality > 2) */}
        {params.dimensionality > 2 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Dimensionality Reduction
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => onReductionChange('pca')}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  reductionMethod === 'pca'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                PCA
              </button>
              <button
                onClick={() => onReductionChange('tsne')}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  reductionMethod === 'tsne'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                t-SNE
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              {reductionMethod === 'pca' && 'PCA: Linear reduction preserving variance'}
              {reductionMethod === 'tsne' && 't-SNE: Non-linear reduction preserving local structure'}
            </p>
          </div>
        )}

        {/* Info Box */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            <strong>Tip:</strong> Adjust parameters to see real-time updates in the visualization.
            Higher spread creates more separated clusters, while noise adds outlier points.
          </p>
        </div>
      </div>
    </div>
  );
}
