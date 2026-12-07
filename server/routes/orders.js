import { Router } from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
const r = Router();
// Public checkout. Prices are re-read from the DB so clients can't tamper with them.
r.post('/', async (req, res, next) => {
  try {
    const { customer, address, items, paymentMethod, notes } = req.body;
    if (!customer?.name || !customer?.phone || !address?.line1 || !address?.city || !items?.length)
      return res.status(400).json({ message: 'Name, phone, address and items are required' });
    const lines = [];
    for (const it of items) {
      const p = await Product.findById(it.productId);
      if (!p || !p.inStock) return res.status(400).json({ message: `${p?.name || 'An item'} is unavailable` });
      const v = p.variants.find((x) => x.label === it.variant) || p.variants[0];
      const qty = Math.max(1, Math.min(50, parseInt(it.qty) || 1));
      lines.push({ product: p._id, name: p.name, variant: v?.label, price: v?.price || 0, qty, image: p.images[0]?.url });
    }
    const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
    const deliveryFee = 0; // adjust here or make configurable
    const order = await Order.create({ customer, address, items: lines, subtotal, deliveryFee, total: subtotal + deliveryFee,
      paymentMethod: paymentMethod === 'whatsapp' ? 'whatsapp' : 'cod', notes });
    res.status(201).json(order);
  } catch (e) { next(e); }
});
export default r;
