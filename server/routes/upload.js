import { Router } from 'express';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { protect, adminOnly } from '../middleware/auth.js';
cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });
const up = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_, f, cb) => /^image\/(jpe?g|png|webp)$/.test(f.mimetype) ? cb(null, true) : cb(new Error('Only JPG, PNG, WEBP')) });
const r = Router();
r.post('/', protect, adminOnly, up.single('image'), (req, res, next) => {
  if (!req.file) return res.status(400).json({ message: 'No image' });
  cloudinary.uploader.upload_stream({ folder: 'brownie', transformation: [{ width: 1600, crop: 'limit', quality: 'auto', fetch_format: 'auto' }] },
    (err, result) => err ? next(err) : res.json({ url: result.secure_url, publicId: result.public_id })).end(req.file.buffer);
});
r.delete('/', protect, adminOnly, async (req, res, next) => {
  try { await cloudinary.uploader.destroy(req.body.publicId); res.json({ ok: true }); } catch (e) { next(e); }
});
export default r;
