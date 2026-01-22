import api from '@/lib/axios';
import type {
  Cart,
  AddToCartRequest,
  UpdateCartItemRequest,
} from '@/types';

export const cartApi = {
  getCart: async (): Promise<Cart> => {
    const { data } = await api.get<Cart>('/cart');
    return data;
  },

  addToCart: async (item: AddToCartRequest): Promise<Cart> => {
    const { data } = await api.post<Cart>('/cart/items', item);
    return data;
  },

  updateCartItem: async (update: UpdateCartItemRequest): Promise<Cart> => {
    const { data } = await api.put<Cart>('/cart/items', update);
    return data;
  },

  removeCartItem: async (cartItemId: number): Promise<void> => {
    await api.delete(`/cart/items/${cartItemId}`);
  },

  clearCart: async (): Promise<void> => {
    await api.delete('/cart');
  },
};

export default cartApi;
