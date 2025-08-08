export interface CartProduct {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface CartData {
  items: CartProduct[];
  itemCount: number;
  total: number;
}
