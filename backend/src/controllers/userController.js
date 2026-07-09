const asyncHandler = require('express-async-handler');
const User = require('../models/User');

// @desc Update current user's profile
// @route PUT /api/users/profile
const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.name = req.body.name || user.name;
  user.phone = req.body.phone || user.phone;
  user.avatar = req.body.avatar || user.avatar;

  if (req.body.password) {
    user.password = req.body.password;
  }

  const updated = await user.save();
  res.status(200).json({
    success: true,
    user: {
      id: updated._id,
      name: updated.name,
      email: updated.email,
      phone: updated.phone,
      avatar: updated.avatar,
      role: updated.role,
    },
  });
});

// @desc Add a shipping address
// @route POST /api/users/addresses
const addAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (req.body.isDefault) {
    user.addresses.forEach((a) => (a.isDefault = false));
  }

  user.addresses.push(req.body);
  await user.save();
  res.status(201).json({ success: true, addresses: user.addresses });
});

// @desc Update an address
// @route PUT /api/users/addresses/:addressId
const updateAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const address = user.addresses.id(req.params.addressId);

  if (!address) {
    res.status(404);
    throw new Error('Address not found');
  }

  Object.assign(address, req.body);
  if (req.body.isDefault) {
    user.addresses.forEach((a) => {
      if (a._id.toString() !== address._id.toString()) a.isDefault = false;
    });
  }

  await user.save();
  res.status(200).json({ success: true, addresses: user.addresses });
});

// @desc Delete an address
// @route DELETE /api/users/addresses/:addressId
const deleteAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  user.addresses = user.addresses.filter(
    (a) => a._id.toString() !== req.params.addressId
  );
  await user.save();
  res.status(200).json({ success: true, addresses: user.addresses });
});

// @desc Track recently viewed product
// @route POST /api/users/recently-viewed
const trackRecentlyViewed = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  const user = await User.findById(req.user._id);

  user.recentlyViewed = user.recentlyViewed.filter((id) => id.toString() !== productId);
  user.recentlyViewed.unshift(productId);
  user.recentlyViewed = user.recentlyViewed.slice(0, 10);

  await user.save();
  res.status(200).json({ success: true, recentlyViewed: user.recentlyViewed });
});

// ===== Admin =====

// @desc Get all customers
// @route GET /api/users
const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-password');
  res.status(200).json({ success: true, count: users.length, users });
});

// @desc Update user role / active state (admin)
// @route PUT /api/users/:id
const adminUpdateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  if (req.body.role) user.role = req.body.role;
  if (typeof req.body.active === 'boolean') user.active = req.body.active;

  await user.save();
  res.status(200).json({ success: true, user });
});

module.exports = {
  updateProfile,
  addAddress,
  updateAddress,
  deleteAddress,
  trackRecentlyViewed,
  getAllUsers,
  adminUpdateUser,
};
