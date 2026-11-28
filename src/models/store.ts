export interface user {
    id: string;
    name: string;
    email: string;
    password: string;
    role: 'admin' | 'seller' | 'buyer';
}

export interface product {
    id: string;
    name: string;
    price: number;
    sellerId: string;
}

export interface order {
    id: string;
    buyerId: string;
    productId: string;
    Quantity: number;
}

export const users: user[] = [];
export const products: product[] = [];
export const orders: order[] = []; 