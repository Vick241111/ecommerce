import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
name: { type: String, required: true },
email: { type: String, required: true, unique: true },
password: { type: String, required: true },
role: { type: String, enum: ['admin', 'seller', 'buyer'], default: 'buyer' }
}, { timestamps: true });

const productSchema = new mongoose.Schema({
name: { type: String, required: true },
price: { type: Number, required: true },
sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

const orderSchema = new mongoose.Schema({
buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
quantity: { type: Number, default: 1 },
status: { type: String, default: 'pending' }
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);
export const Product = mongoose.model('Product', productSchema);
export const Order = mongoose.model('Order', orderSchema);

// Keep old interfaces for your other files to not break
export interface user {
id: string;
name: string;
email: string;
password: string;
role: 'admin' | 'seller' | 'buyer';
}
export interface product {
id: string;
name: string;
price: number;
sellerId: string;
}
export interface order {
id: string;
buyerId: string;
}
