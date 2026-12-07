import { Router } from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { protect, adminOnly } from '../middleware/auth.js';
const r = Router();
r.use(protect, adminOnly);
const live = { $match: { status: { $ne: 'cancelled' } } };
r.get('/stats', async (_, res, next) => {
  try {
    const [totalOrders, totalProducts, rev, recent, best] = await Promise.all([
      Order.countDocuments(), Product.countDocuments(),
      Order.aggregate([live, { $group: { _id: null, total: { $sum: '$total' } } }]),
      Order.find().sort('-createdAt').limit(5),
      Order.aggregate([live, { $unwind: '$items' }, { $group: { _id: '$items.name', qty: { $sum: '$items.qty' } } }, { $sort: { qty: -1 } }, { $limit: 5 }]),
    ]);
    res.json({ totalOrders, totalProducts, revenue: rev[0]?.total || 0, recentOrders: recent, bestSellers: best });
  } catch (e) { next(e); }
});
r.get('/orders', async (req, res, next) => {
  try { res.json(await Order.find(req.query.status ? { status: req.query.status } : {}).sort('-createdAt')); } catch (e) { next(e); }
});
r.get('/orders/:id', async (req, res, next) => {
  try { const o = await Order.findById(req.params.id); o ? res.json(o) : res.status(404).json({ message: 'Order not found' }); } catch (e) { next(e); }
});
r.patch('/orders/:id', async (req, res, next) => {
  try {
    const { status, notes } = req.body;
    const o = await Order.findByIdAndUpdate(req.params.id, { ...(status && { status }), ...(notes !== undefined && { notes }) }, { new: true, runValidators: true });
    o ? res.json(o) : res.status(404).json({ message: 'Order not found' });
  } catch (e) { next(e); }
});
export default r;
