export type CartItem = {
  id: number;
  cart_id: number;
  product_id: number;
  quantity: 1; // always 1 for second-hand
  price_snapshot: number;
  created_at: string;
  updated_at: string;
};
