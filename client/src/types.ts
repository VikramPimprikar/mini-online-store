export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    category: string;
    image: string;
    stock: number;
}

export interface UserProfile {
    id?: number;
    name: string;
    email: string;
    phone?: string;
    address?: string;
}
