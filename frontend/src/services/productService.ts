import api from '@/lib/axios';
import type {
  Product,
  ProductFilter,
  PagedResult,
} from '@/types';

export const productApi = {
  getProducts: async (filter: ProductFilter): Promise<PagedResult<Product>> => {
    const { data } = await api.get<PagedResult<Product>>('/products', {
      params: filter,
    });
    return data;
  },

  getProductById: async (id: number): Promise<Product> => {
    const { data } = await api.get<Product>(`/products/${id}`);
    return data;
  },

  getProductBySlug: async (slug: string): Promise<Product> => {
    const { data } = await api.get<Product>(`/products/slug/${slug}`);
    return data;
  },

  getFeaturedProducts: async (count: number = 10): Promise<Product[]> => {
    const { data } = await api.get<Product[]>('/products/featured', {
      params: { count },
    });
    return data;
  },

  getBestSellers: async (count: number = 10): Promise<Product[]> => {
    const { data } = await api.get<Product[]>('/products/best-sellers', {
      params: { count },
    });
    return data;
  },
};

export default productApi;
