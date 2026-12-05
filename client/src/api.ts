import type { Product } from "./types";

export async function getProducts(): Promise<Product[]> {
  const response = await fetch("http://localhost:4000/api/products");

  if (!response.ok) {
    throw new Error("Failed to load products");
  }

  return response.json();
}

export async function getProductById(id: string): Promise<Product> {
  const response = await fetch(
    `http://localhost:4000/api/products/${id}`
  );

  if (!response.ok) {
    throw new Error("Product not found");
  }

  return response.json();
}
