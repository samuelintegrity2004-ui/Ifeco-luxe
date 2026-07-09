const asyncHandler = require('express-async-handler');
const crypto = require('crypto');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');

const generateOrderNumber = () => {
  const rand = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `IFL-${Date.now().toString().slice(-6)}-${rand}`;
};

const TAX_RATE = 0.075; // 7.5% VAT
const FLAT_SHIPPING = 2500; // NGN flat rate, waived above threshold
const FREE_SHIPPING_THRESHOLD = 50000;

// @desc Create new order from current cart
// @route POST /api/orders
const createOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, paymentMethod } = req.body;

  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
  if (!cart || cart.items.length === 0) {
    res.status(400);
    throw new Error('Your cart is empty');
  }

  let itemsPrice = 0;
  const orderItems = cart.items.map((item) => {
    const price = item.product.discountPrice || item.product.price;
    itemsPrice += price * item.quantity;
    return {
      product: item.product._id,
      name: item.product.name,
      image: item.product.images[0],
      price,
      quantity: item.quantity,
    };
  });

  let discountAmount = 0;
  if (cart.couponCode) {
    const coupon = await Coupon.findOne({ code: cart.couponCode, active: true });
    if (coupon && coupon.expiresAt > new Date() && itemsPrice >= coupon.minOrderAmount) {
      discountAmount =
        coupon.discountType === 'percentage'
          ? (itemsPrice * coupon.discountValue) / 100
          : coupon.discountValue;
    }
  }

  const shippingPrice = itemsPrice >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  const taxPrice = Math.round((itemsPrice - discountAmount) * TAX_RATE);
  const totalPrice = Math.max(itemsPrice - discountAmount + taxPrice + shippingPrice, 0);

  const order = await Order.create({
    user: req.user._id,
    orderNumber: generateOrderNumber(),
    items: orderItems,
    shippingAddress,
    paymentMethod: paymentMethod || 'card',
    couponCode: cart.couponCode || undefined,
    itemsPrice,
    taxPrice,
    shippingPrice,
    discountAmount,
    totalPrice,
  });

  // Decrement stock
  await Promise.all(
    cart.items.map((item) =>
      Product.findByIdAndUpdate(item.product._id, { $inc: { stock: -item.quantity } })
    )
  );

  // Clear the cart
  cart.items = [];
  cart.couponCode = null;
  await cart.save();

  res.status(201).json({ success: true, order });
});

// @desc Mark order as paid (simulated payment success)
// @route PUT /api/orders/:id/pay
const payOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (order.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this order');
  }

  order.isPaid = true;
  order.paidAt = Date.now();
  order.status = 'processing';
  order.paymentResult = {
    id: req.body.id || crypto.randomUUID(),
    status: 'completed',
    updateTime: new Date().toISOString(),
    email: req.user.email,
  };

  const updatedOrder = await order.save();
  res.status(200).json({ success: true, order: updatedOrder });
});

// @desc Get logged in user's orders
// @route GET /api/orders/my-orders
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json({ success: true, orders });
});

// @desc Get single order by id
// @route GET /api/orders/:id
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to view this order');
  }

  res.status(200).json({ success: true, order });
});

// ===== Admin =====

// @desc Get all orders
// @route GET /api/orders
const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({}).populate('user', 'name email').sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: orders.length, orders });
});

// @desc Update order status
// @route PUT /api/orders/:id/status
const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.status = req.body.status;
  if (req.body.status === 'delivered') {
    order.deliveredAt = Date.now();
  }

  await order.save();
  res.status(200).json({ success: true, order });
});

module.exports = {
  createOrder,
  payOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
};
