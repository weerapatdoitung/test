export interface User {

    ID: number;
    email: string;
    name: string;
    CreatedAt?: string;
    UpdatedAt?: string;
    DeletedAt?: string;
}

export interface Product {

    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    categoryId: number;
    created_at: string;
    updated_at: string;
}


export interface LoginResponse {
    message: string;
    token: string;
    user: User;
}