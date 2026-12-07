import { Router } from 'express';
import User from '../models/User.js';
import { sign, protect } from '../middleware/auth.js';
const r = Router();
const pub = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });
r.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 8) return res.status(400).json({ message: 'Name, email and 8+ char password required' });
    if (await User.findOne({ email })) return res.status(409).json({ message: 'Email already registered' });
    const u = await User.create({ name, email, password }); // role is always customer
    res.status(201).json({ token: sign(u), user: pub(u) });
  } catch (e) { next(e); }
});
r.post('/login', async (req, res, next) => {
  try {
    const u = await User.findOne({ email: req.body.email }).select('+password');
    if (!u || !(await u.matches(req.body.password || ''))) return res.status(401).json({ message: 'Invalid credentials' });
    res.json({ token: sign(u), user: pub(u) });
  } catch (e) { next(e); }
});
r.get('/me', protect, (req, res) => res.json({ user: pub(req.user) }));
export default r;
