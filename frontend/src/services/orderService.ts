import api from '@/lib/axios';
import type {
  Order,
  CreateOrderRequest,
  PaymentIntentResponse,
} from '@/types';

export const orderApi = {
  createOrder: async (orderData: CreateOrderRequest): Promise<Order> => {
    const { data } = await api.post<Order>('/orders', orderData);
    return data;
  },

  getOrderById: async (id: number): Promise<Order> => {
    const { data } = await api.get<Order>(`/orders/${id}`);
    return data;
  },

  getUserOrders: async (): Promise<Order[]> => {
    const { data } = await api.get<Order[]>('/orders');
    return data;
  },

  cancelOrder: async (id: number): Promise<void> => {
    await api.post(`/orders/${id}/cancel`);
  },

  createPaymentIntent: async (orderId: number): Promise<PaymentIntentResponse> => {
    const { data } = await api.post<PaymentIntentResponse>('/payments/create-payment-intent', {
      orderId,
    });
    return data;
  },

  processCashOnDelivery: async (orderId: number): Promise<void> => {
    await api.post(`/payments/${orderId}/cash-on-delivery`);
  },
};

export default orderApi;
