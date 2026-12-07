// Creates the admin user + starter products WITHOUT images/prices/reviews. Add those in the admin dashboard.
import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Product from '../models/Product.js';
await mongoose.connect(process.env.MONGODB_URI);
if (!(await User.findOne({ email: process.env.ADMIN_EMAIL })))
  await User.create({ name: 'Admin', email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD, role: 'admin' });
const names = ['Classic Fudgy','Double Chocolate','Walnut','Nutella','Oreo','Belgian Chocolate','White Chocolate','Red Velvet','Caramel'];
for (const n of names) {
  const name = `${n} Brownies`;
  if (!(await Product.findOne({ name })))
    await Product.create({ name, category: name, description: 'Edit this description in the admin dashboard.',
      variants: [{ label: 'Box of 4', price: 0 }, { label: 'Box of 9', price: 0 }], allergens: ['Gluten', 'Eggs', 'Milk'], inStock: false });
}
if (!(await Product.findOne({ category: 'Brownie Gift Boxes' })))
  await Product.create({ name: 'Brownie Gift Box', category: 'Brownie Gift Boxes', variants: [{ label: 'Box of 12', price: 0 }], inStock: false, flags: { giftCollection: true } });
console.log('Seeded. Set real prices/photos in admin, then mark in stock.');
process.exit(0);
