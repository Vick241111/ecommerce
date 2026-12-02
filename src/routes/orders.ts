import { Router } from 'express';
import { z } from 'zod';
import { Order, Product } from '../models/store';
import { protect, authorize } from '../middleware/auth';

const router = Router();

const orderSchema = z.object({
productId: z.string(),
quantity: z.number().positive(),
});

// GET MY ORDERS - now from MongoDB
router.get('/', protect, async (req, res) => {
try {
const user = (req as any).user;

let orders;
if (user.role === 'admin') {
// Admin sees all orders with buyer and product details
orders = await Order.find().populate('buyerId', 'name email').populate('productId', 'name price');
} else {
// Buyer sees only his own orders
orders = await Order.find({ buyerId: user.id }).populate('productId', 'name price');
}

res.json(orders);
} catch (err) {
res.status(500).json({ message: 'Error fetching orders', error: err });
}
});

// CREATE ORDER - now saves to MongoDB forever
router.post('/', protect, async (req, res) => {
try {
const user = (req as any).user;
const { productId, quantity } = orderSchema.parse(req.body);

const product = await Product.findById(productId);
if (!product) return res.status(404).json({ message: 'Product not found' });

const newOrder = await Order.create({
buyerId: user.id,
productId,
quantity,
status: 'pending'
});

res.status(201).json({ message: 'Order saved to MongoDB!', order: newOrder });
} catch (err) {
res.status(500).json({ message: 'Error creating order', error: err });
}
});

export default router;
