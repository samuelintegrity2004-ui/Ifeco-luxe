const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');

// @desc Dashboard analytics summary
// @route GET /api/admin/dashboard
const getDashboardStats = asyncHandler(async (req, res) => {
  const [totalOrders, totalProducts, totalCustomers, revenueAgg, recentOrders, lowStock] =
    await Promise.all([
      Order.countDocuments(),
      Product.countDocuments(),
      User.countDocuments({ role: 'customer' }),
      Order.aggregate([
        { $match: { isPaid: true } },
        { $group: { _id: null, total: { $sum: '$totalPrice' } } },
      ]),
      Order.find({}).sort({ createdAt: -1 }).limit(5).populate('user', 'name email'),
      Product.find({ stock: { $lte: 5 } }).select('name stock sku'),
    ]);

  res.status(200).json({
    success: true,
    stats: {
      totalOrders,
      totalProducts,
      totalCustomers,
      totalRevenue: revenueAgg[0]?.total || 0,
      recentOrders,
      lowStock,
    },
  });
});

module.exports = { getDashboardStats };
