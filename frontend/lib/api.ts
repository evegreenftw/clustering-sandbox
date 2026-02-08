import axios from 'axios';
import { ClusterData, ClusterRequest } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function clusterData(request: ClusterRequest): Promise<ClusterData> {
  try {
    const response = await axios.post<ClusterData>(`${API_URL}/cluster`, request);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.detail || 'Failed to cluster data');
    }
    throw error;
  }
}

export async function clusterCSV(
  file: File,
  algorithm: string,
  algorithmParams: any,
  reductionMethod?: string
): Promise<ClusterData> {
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('algorithm', algorithm);
    formData.append('algorithm_params', JSON.stringify(algorithmParams));
    if (reductionMethod) {
      formData.append('reduction_method', reductionMethod);
    }

    const response = await axios.post<ClusterData>(`${API_URL}/cluster-csv`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.detail || 'Failed to cluster CSV data');
    }
    throw error;
  }
}

export async function getAlgorithms(): Promise<any> {
  try {
    const response = await axios.get(`${API_URL}/algorithms`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error('Failed to fetch algorithms');
    }
    throw error;
  }
}
