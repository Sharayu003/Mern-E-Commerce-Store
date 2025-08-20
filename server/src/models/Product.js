import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true },
  image: { type: String, default: '' },
  countInStock: { type: Number, default: 0 },
  category: { type: String, default: 'general' },
}, { timestamps: true });

export default mongoose.model('Product', productSchema);
