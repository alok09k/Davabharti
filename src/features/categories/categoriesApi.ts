// medicinesApi.ts (or better: categoriesApi.ts)
import api from '@/lib/axios';

export interface Category {
  id: string;
  name: string;
}

export const fetchCategoriesApi = async (): Promise<Category[]> => {
  const { data } = await api.get('/category'); // adjust ENDPOINT
  console.log('stat', data.data);
  return data?.data.categories ;
};
