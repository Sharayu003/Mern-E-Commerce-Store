import express from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, async (req, res) => {
  try {
    const { items } = req.body; // [{ productId, qty }]
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }
    // fetch products & compute total
    const populated = await Promise.all(items.map(async (i) => {
      const p = await Product.findById(i.productId);
      if (!p) throw new Error('Product not found');
      return { product: p._id, name: p.name, qty: i.qty, price: p.price };
    }));
    const total = populated.reduce((sum, i) => sum + i.qty * i.price, 0);
    const order = await Order.create({ user: req.user.id, items: populated, total });
    res.status(201).json(order);
  } catch (e) {
    res.status(500).json({ message: 'Order failed', error: e.message });
  }
});

router.get('/my', protect, async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort('-createdAt');
  res.json(orders);
});

export default router;
