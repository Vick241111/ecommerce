import { Router } from 'express';
import { z } from 'zod';
import { products } from '../models/store';
import { protect, authorize } from '../middleware/auth';

const router = Router();

const productSchema = z.object({
name: z.string().min(2),
price: z.number().positive(),
});

// GET ALL PRODUCTS 
router.get('/', (req, res) => {
res.json(products);
});

// GET ONE PRODUCT
router.get('/:id', (req, res) => {
const product = products.find((p) => p.id === req.params.id);
if (!product) {
return res.status(404).json({ error: 'Product not found' });
}
res.json(product);
});

// CREATE PRODUCT - only logged in seller or admin
router.post('/', protect, authorize('seller', 'admin'), (req, res) => {
const check = productSchema.safeParse(req.body);
if (!check.success) {
return res.status(400).json({ error: check.error.issues });
}

const { name, price } = check.data;

const newProduct = {
id: Date.now().toString(),
name,
price,
sellerId: (req as any).user.id,
};

products.push(newProduct);
res.status(201).json({ message: 'Product created', product: newProduct });
});

// DELETE PRODUCT - only seller or admin
router.delete('/:id', protect, authorize('seller', 'admin'), (req, res) => {
const index = products.findIndex((p) => p.id === req.params.id);
if (index === -1) {
return res.status(404).json({ error: 'Product not found' });
}

products.splice(index, 1);
res.json({ message: 'Product deleted' });
});

export default router;
