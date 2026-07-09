const asyncHandler = require('express-async-handler');
const User = require('../models/User');

const getWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('wishlist');
  res.status(200).json({ success: true, wishlist: user.wishlist });
});

const addToWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  const user = await User.findById(req.user._id);

  if (!user.wishlist.includes(productId)) {
    user.wishlist.push(productId);
    await user.save();
  }

  await user.populate('wishlist');
  res.status(200).json({ success: true, wishlist: user.wishlist });
});

const removeFromWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const user = await User.findById(req.user._id);

  user.wishlist = user.wishlist.filter((id) => id.toString() !== productId);
  await user.save();
  await user.populate('wishlist');

  res.status(200).json({ success: true, wishlist: user.wishlist });
});

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
