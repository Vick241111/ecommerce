import { Router } from 'express';
import { z } from 'zod';
import { orders, products } from '../models/store';
import { protect, authorize } from '../middleware/auth';

const router = Router();

const orderSchema = z.object({
productId: z.string(),
quantity: z.number().positive(),
});

// GET MY ORDERS, must login
// Admin sees all, buyer sees only his own
router.get('/', protect, (req, res) => {
const user = (req as any).user;

if (user.role === 'admin') {
return res.json(orders);
}

const myOrders = orders.filter((o) => o.buyerId === user.id);
res.json(myOrders);
});

// CREATE ORDER - only logged in buyer (or admin)
router.post('/', protect, authorize('buyer', 'admin'), (req, res) => {
const check = orderSchema.safeParse(req.body);
if (!check.success) {
return res.status(400).json({ error: check.error.issues });
}

const { productId, quantity } = check.data;

const product = products.find((p) => p.id === productId);
if (!product) {
return res.status(404).json({ error: 'Product not found' });
}

const newOrder = {
id: Date.now().toString(),
buyerId: (req as any).user.id,
productId: productId,
Quantity: quantity,
};

orders.push(newOrder);
res.status(201).json({ message: 'Order created', order: newOrder });
});

export default router;
