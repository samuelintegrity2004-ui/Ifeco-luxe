const express = require('express');
const multer = require('multer');
const { protect, admin } = require('../middleware/auth');
const { uploadImages } = require('../controllers/uploadController');

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 6,
  },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      const error = new Error('Only image uploads are allowed');
      error.name = 'MulterError';
      return cb(error);
    }
    cb(null, true);
  },
});

router.post('/images', protect, admin, upload.array('images', 6), uploadImages);

module.exports = router;
