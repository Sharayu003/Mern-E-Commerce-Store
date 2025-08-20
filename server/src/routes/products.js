import express from 'express';
import Product from '../models/Product.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const { q } = req.query;
  const query = q ? { name: { $regex: q, $options: 'i' } } : {};
  const products = await Product.find(query).sort('-createdAt');
  res.json(products);
});

router.get('/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

// Simple create (auth required). In production, add admin check.
router.post('/', protect, async (req, res) => {
  try {
    const { name, slug, description, price, image, countInStock, category } = req.body;
    const exists = await Product.findOne({ slug });
    if (exists) return res.status(409).json({ message: 'Product slug already exists' });
    const product = await Product.create({ name, slug, description, price, image, countInStock, category });
    res.status(201).json(product);
  } catch (e) {
    res.status(500).json({ message: 'Create failed', error: e.message });
  }
});

export default router;
