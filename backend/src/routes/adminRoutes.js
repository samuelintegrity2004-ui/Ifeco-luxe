const express = require('express');
const { protect, admin } = require('../middleware/auth');
const { getDashboardStats } = require('../controllers/adminController');

const router = express.Router();

router.use(protect, admin);

router.get('/dashboard', getDashboardStats);

module.exports = router;
