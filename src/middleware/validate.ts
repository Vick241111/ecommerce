import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';

// Register
export const registerSchema = z.object({
    name: z.string().min(2, "Name is too short"),
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

// Login
export const loginSchema = z.object({
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

// Product; price and stock can't be negative
export const productSchema = z.object({
    name: z.string().min(2, "Product name is too short"),
    description: z.string() .min(5, "Description is too short"),
    price: z.number() .positive("Price must be a positive number"),
    stock: z.number() .min(0, "Stock can't be negative"),
});

// Middleware that checks it
export const validate = (schema: z.ZodSchema) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({ error: result.error.issues });
        }
        next();
    };
};