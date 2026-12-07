import { Router } from 'express';
import Product from '../models/Product.js';
import { protect, adminOnly } from '../middleware/auth.js';
const r = Router();
r.get('/', async (req, res, next) => {
  try {
    const { category, flag, q } = req.query;
    const f = {};
    if (category) f.category = category;
    if (flag) f[`flags.${flag}`] = true;
    if (q) f.name = new RegExp(String(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    res.json(await Product.find(f).sort('-createdAt'));
  } catch (e) { next(e); }
});
r.get('/categories', async (_, res, next) => { try { res.json(await Product.distinct('category')); } catch (e) { next(e); } });
r.get('/:slug', async (req, res, next) => {
  try {
    const p = await Product.findOne({ slug: req.params.slug });
    if (!p) return res.status(404).json({ message: 'Product not found' });
    const related = await Product.find({ category: p.category, _id: { $ne: p._id } }).limit(4);
    res.json({ product: p, related });
  } catch (e) { next(e); }
});
r.post('/', protect, adminOnly, async (req, res, next) => { try { res.status(201).json(await Product.create(req.body)); } catch (e) { next(e); } });
r.put('/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Product not found' });
    Object.assign(p, req.body); res.json(await p.save());
  } catch (e) { next(e); }
});
r.delete('/:id', protect, adminOnly, async (req, res, next) => { try { await Product.findByIdAndDelete(req.params.id); res.json({ ok: true }); } catch (e) { next(e); } });
export default r;
