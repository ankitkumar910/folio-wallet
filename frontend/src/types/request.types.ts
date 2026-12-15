export type RegisterRequest = {
    firstName: string;
    lastName?: string;
    phone?: string;
    age: string;
    email: string;
    password: string;
    address?: string;
    country: string;
};