import { Router } from 'express';
import { z } from 'zod';
import { Product } from '../models/store';
import { protect, authorize } from '../middleware/auth';

const router = Router();

const productSchema = z.object({
name: z.string(),
price: z.number().positive(),
});

// GET ALL PRODUCTS
router.get('/', async (req, res) => {
const products = await Product.find();
res.json(products);
});

// CREATE PRODUCT (seller only)
router.post('/', protect, authorize('seller', 'admin'), async (req, res) => {
const { name, price } = productSchema.parse(req.body);
const user = (req as any).user;
const product = await Product.create({ name, price, sellerId: user.id });
res.status(201).json(product);
});

export default router;
