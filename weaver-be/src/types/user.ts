export type User = {
  id: number;
  email: string;
  password_hash: string;
  full_name: string;
  phone?: string;
  address?: Address;
  role?: string;
  created_at: string; // ISO string
  updated_at: string; // ISO string
};

export type Address = {
  id: number;
  user_id: number;
  label?: string;
  full_name: string;
  phone?: string;
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postal_code?: string;
  country: string;
  is_default?: boolean;
  created_at: string;
  updated_at: string;
};
