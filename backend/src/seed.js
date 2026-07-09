require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const connectDB = require('./config/db');
const Product = require('./models/Product');
const User = require('./models/User');
const Coupon = require('./models/Coupon');
const products = require('./data/products');

const seed = async () => {
  await connectDB();

  console.log('Clearing existing products, coupons, and demo admin...');
  await Product.deleteMany({});
  await Coupon.deleteMany({});
  await User.deleteMany({ email: 'admin@ifecoluxe.com' });

  console.log('Seeding products...');
  await Product.insertMany(products);

  console.log('Seeding demo admin user (email: admin@ifecoluxe.com / password: Admin@12345)...');
  await User.create({
    name: 'Ifeco Luxe Admin',
    email: 'admin@ifecoluxe.com',
    password: 'Admin@12345',
    role: 'admin',
    isEmailVerified: true,
  });

  console.log('Seeding demo coupon (WELCOME10)...');
  await Coupon.create({
    code: 'WELCOME10',
    discountType: 'percentage',
    discountValue: 10,
    minOrderAmount: 10000,
    expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    maxUses: 1000,
  });

  console.log('Seed complete.');
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
