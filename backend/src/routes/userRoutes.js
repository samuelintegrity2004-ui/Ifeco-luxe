const express = require('express');
const { protect, admin } = require('../middleware/auth');
const {
  updateProfile,
  addAddress,
  updateAddress,
  deleteAddress,
  trackRecentlyViewed,
  getAllUsers,
  adminUpdateUser,
} = require('../controllers/userController');

const router = express.Router();

router.use(protect);

router.put('/profile', updateProfile);
router.post('/addresses', addAddress);
router.put('/addresses/:addressId', updateAddress);
router.delete('/addresses/:addressId', deleteAddress);
router.post('/recently-viewed', trackRecentlyViewed);

// Admin
router.get('/', admin, getAllUsers);
router.put('/:id', admin, adminUpdateUser);

module.exports = router;
