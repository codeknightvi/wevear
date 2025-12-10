import { Product } from "@_types";
import { ApiResponse } from "@_types/api";

export async function getProducts(): Promise<ApiResponse<Product[]>> {
  const response = await fetch("http://localhost:4000/products");
  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }
  return response.json();
}
