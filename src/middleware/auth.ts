import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const SECRET = 'my-secret-key-123';

// 1. Check if user is logged in
export const protect = (req: Request, res: Response, next: NextFunction) => {
const header = req.headers.authorization;

if (!header || !header.startsWith('Bearer ')) {
return res.status(401).json({ error: 'No token, please login' });
}

const token = header.split(' ')[1];

try {
const decoded = jwt.verify(token, SECRET) as any;
(req as any).user = decoded; // save user inside req
next();
} catch {
return res.status(401).json({ error: 'Invalid token' });
}
};

// 2. Check role, only seller or admin
export const authorize = (...roles: string[]) => {
return (req: Request, res: Response, next: NextFunction) => {
const user = (req as any).user;
if (!user || !roles.includes(user.role)) {
return res.status(403).json({ error: 'You are not allowed to do this' });
}
next();
};
};
