import api from '@/lib/axios';
import type { Category } from '@/types';

export const categoryApi = {
  getCategories: async (): Promise<Category[]> => {
    const { data } = await api.get<Category[]>('/categories');
    return data;
  },

  getCategoryById: async (id: number): Promise<Category> => {
    const { data } = await api.get<Category>(`/categories/${id}`);
    return data;
  },
};

export default categoryApi;
