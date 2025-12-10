//make it to be shared with be
export type Product = {
  id: number;
  title: string;
  slug: string;
  description?: string;
  price: number;
  condition: "new" | "like_new" | "used" | "fair" | string;
  category?: string;
  brand?: string;
  is_sold: boolean;
  sold_at?: string; // ISO timestamp
  created_at: string; // ISO timestamp
  updated_at: string; // ISO timestamp
};
