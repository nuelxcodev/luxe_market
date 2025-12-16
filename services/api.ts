import { CartItem, OrderResponse, Product, UserInfo } from '../types';
import { MOCK_PRODUCTS } from '../constants';

const DELAY_MS = 800;

export const fetchProducts = async (): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_PRODUCTS);
    }, DELAY_MS);
  });
};

export const fetchProductById = async (id: number): Promise<Product | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_PRODUCTS.find(p => p.id === id));
    }, DELAY_MS);
  });
};

export const addToCart = async (product: CartItem): Promise<{ status: string; product: CartItem }> => {
  console.log('API: Add to cart request:', product);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ status: 'success', product });
    }, 500);
  });
};

export const submitOrder = async (orderData: UserInfo & { items: CartItem[]; total: number }): Promise<OrderResponse> => {
  console.log('API: Order submission request:', orderData);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        status: 'success',
        orderId: `ORD-${Math.floor(Math.random() * 100000)}`,
        orderData
      });
    }, 1500);
  });
};
