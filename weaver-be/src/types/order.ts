export type Order = {
  id: number;
  user_id: number;
  address_id?: number;
  status: "pending" | "paid" | "shipped" | "completed" | "cancelled" | string;
  subtotal_amount: number;
  shipping_amount: number;
  discount_amount: number;
  total_amount: number;
  currency: string; // usually 'THB'
  created_at: string; // ISO timestamp
  updated_at: string; // ISO timestamp
};
