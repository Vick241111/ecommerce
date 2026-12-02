import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { User } from '../models/store';
import { validate, loginSchema } from '../middleware/validate';

const router = Router();
const SECRET = process.env.JWT_SECRET || 'my-secret-key-123';

// Validation
const registerSchema = z.object({
name: z.string().min(2),
email: z.string().email(),
password: z.string().min(6),
role: z.enum(['admin', 'seller', 'buyer']).optional(),
});

// REGISTER - Now saves to MongoDB forever
router.post('/register', validate(registerSchema), async (req, res) => {
try {
const { name, email, password, role } = req.body;

const existingUser = await User.findOne({ email });
if (existingUser) {
return res.status(400).json({ message: 'User already exists' });
}

const hashedPassword = await bcrypt.hash(password, 10);

const newUser = await User.create({
name,
email,
password: hashedPassword,
role: role || 'buyer'
});

const token = jwt.sign({ id: newUser._id, role: newUser.role }, SECRET, { expiresIn: '7d' });

res.status(201).json({
message: 'User registered and saved to MongoDB!',
token,
user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role }
});
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error', error: err });
}
});

// LOGIN - Now checks MongoDB
router.post('/login', validate(loginSchema), async (req, res) => {
try {
const { email, password } = req.body;

const user = await User.findOne({ email });
if (!user) return res.status(400).json({ message: 'Invalid credentials' });

const isMatch = await bcrypt.compare(password, user.password);
if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

const token = jwt.sign({ id: user._id, role: user.role }, SECRET, { expiresIn: '7d' });

res.json({
token,
user: { id: user._id, name: user.name, email: user.email, role: user.role }
});
} catch (err) {
res.status(500).json({ message: 'Server error' });
}
});

export default router;
