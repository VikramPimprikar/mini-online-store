import type { Product, UserProfile } from "./types";

// Backend URL: set VITE_API_URL in client/.env (local) or in Vercel (production).
export const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://mini-online-store-sbtt.onrender.com"
).replace(/\/+$/, "");

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API_URL}/api/products`);
  if (!response.ok) throw new Error("Failed to load products");
  return response.json();
}

export async function getProductById(id: string): Promise<Product> {
  const response = await fetch(`${API_URL}/api/products/${id}`);
  if (!response.ok) throw new Error("Product not found");
  return response.json();
}

export async function getProfile(token: string): Promise<UserProfile> {
  const response = await fetch(`${API_URL}/api/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.message || "Failed to load profile.") as Error & { status?: number };
    error.status = response.status;
    throw error;
  }

  return data.user;
}

export async function updateProfile(
  token: string,
  profile: { name: string; email: string; phone: string; address: string }
): Promise<UserProfile> {
  const response = await fetch(`${API_URL}/api/profile`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(profile),
  });

  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.message || "Failed to update profile.") as Error & { status?: number };
    error.status = response.status;
    throw error;
  }

  return data.user;
}