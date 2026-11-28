import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { users } from '../models/store';

const router = Router();
const SECRET = 'my-secret-key-123';

// Validation
const registerSchema = z.object({
name: z.string().min(2),
email: z.string().email(),
password: z.string().min(6),
role: z.enum(['admin', 'seller', 'buyer']).optional(),
});

// REGISTER
router.post('/register', async (req, res) => {
const check = registerSchema.safeParse(req.body);
if (!check.success) {
return res.status(400).json({ error: check.error.issues });
}

const { name, email, password, role } = check.data;

const exists = users.find((u) => u.email === email);
if (exists) {
return res.status(400).json({ error: 'Email already used' });
}

const hashed = await bcrypt.hash(password, 10);

const newUser = {
id: Date.now().toString(),
name,
email,
password: hashed,
role: role || 'buyer',
};

users.push(newUser);

const token = jwt.sign({ id: newUser.id, role: newUser.role }, SECRET);

res.status(201).json({
message: 'User created',
token,
user: { id: newUser.id, name, email, role: newUser.role },
});
});

// LOGIN
router.post('/login', async (req, res) => {
const { email, password } = req.body;

const user = users.find((u) => u.email === email);
if (!user) {
return res.status(400).json({ error: 'Invalid email or password' });
}

const match = await bcrypt.compare(password, user.password);
if (!match) {
return res.status(400).json({ error: 'Invalid email or password' });
}

const token = jwt.sign({ id: user.id, role: user.role }, SECRET);

res.json({
message: 'Login successful',
token,
user: { id: user.id, name: user.name, email: user.email, role: user.role },
});
});

export default router;
