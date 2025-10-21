
import api from '@/lib/axios';
import { Category, CategoriesListResponse } from './type';

export const fetchCategoriesApi = async (): Promise<Category[]> => {
  const response = await api.get<CategoriesListResponse>('/category');
  return response.data.categories; // Adjust based on your actual API response structure
};
