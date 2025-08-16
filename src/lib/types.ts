export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export interface UserSession {
  id: string;
  user_id: string;
  expires_at: string;
  created_at: string;
}

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  created_at: string;
  updated_at: string;
}

export interface UserAddress {
  id: string;
  user_id: string;
  name: string;
  phone: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total_amount: number;
  shipping_address_id?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
  created_at: string;
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  phone?: string;
}

// Cart types
export interface AddToCartData {
  product_id: string;
  quantity: number;
}

export interface UpdateCartItemData {
  quantity: number;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  token?: string;
  error?: string;
}

// Checkout types
export interface PaymentInfo {
  bankName: string;
  bankAddress: string;
  routingNumber: string;
  swiftCode: string;
  accountNumber: string;
  accountType: string;
  beneficiaryName: string;
}

export interface CheckoutConfig {
  title: string;
  billingSection: {
    title: string;
    submitButtonText: string;
  };
  orderSummary: {
    title: string;
    totalLabel: string;
  };
  contactDialog: {
    title: string;
    description: string;
    paymentDeclaration: {
      title: string;
      content: string;
    };
    buttons: {
      cancel: string;
      confirm: string;
    };
  };
  paymentInfo: PaymentInfo;
  messages: {
    success: string;
    emptyCart: string;
  };
}
