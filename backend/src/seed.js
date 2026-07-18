require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const connectDB = require('./config/db');
const Product = require('./models/Product');
const User = require('./models/User');
const Coupon = require('./models/Coupon');
const products = require('./data/products');

const seed = async () => {
  await connectDB();

  console.log('Clearing existing products and coupons...');
  await Product.deleteMany({});
  await Coupon.deleteMany({});

  console.log('Seeding products...');
  await Product.insertMany(products);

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
