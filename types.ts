export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
  options?: {
    sizes?: string[];
    colors?: string[];
  };
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  zip: string;
  cardName: string;
  cardNumber: string;
  expDate: string;
  cvv: string;
}

export interface OrderResponse {
  status: 'success' | 'error';
  orderId?: string;
  orderData?: UserInfo & { items: CartItem[]; total: number };
}
