import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, unique: true, index: true },
  category: { type: String, required: true, index: true },
  description: { type: String, default: '' },
  images: [{ url: String, publicId: String }],
  variants: [{ label: String, price: { type: Number, required: true, min: 0 } }], // LKR
  ingredients: [String],
  allergens: [String],
  inStock: { type: Boolean, default: true },
  stock: { type: Number, default: 0, min: 0 },
  flags: { bestSeller: Boolean, favorite: Boolean, limitedEdition: Boolean, giftCollection: Boolean },
  rating: { avg: { type: Number, default: 0 }, count: { type: Number, default: 0 } }, // only from real reviews
}, { timestamps: true });
schema.pre('validate', function (next) {
  if (!this.slug || this.isModified('name'))
    this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  next();
});
export default mongoose.model('Product', schema);
