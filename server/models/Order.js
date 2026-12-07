import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  orderNumber: { type: String, unique: true },
  customer: { name: String, phone: String, email: String },
  address: { line1: String, line2: String, city: String, postalCode: String },
  items: [{ product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }, name: String, variant: String, price: Number, qty: Number, image: String }],
  subtotal: Number, deliveryFee: { type: Number, default: 0 }, total: Number,
  paymentMethod: { type: String, enum: ['cod', 'whatsapp'], default: 'cod' },
  status: { type: String, enum: ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'], default: 'pending' },
  notes: String,
}, { timestamps: true });
schema.pre('save', function (next) {
  if (!this.orderNumber) this.orderNumber = 'BR-' + Date.now().toString(36).toUpperCase() + Math.floor(Math.random() * 90 + 10);
  next();
});
export default mongoose.model('Order', schema);
