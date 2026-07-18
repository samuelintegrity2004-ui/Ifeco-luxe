const asyncHandler = require('express-async-handler');
const { cloudinary, CLOUDINARY_FOLDER } = require('../config/cloudinary');

const uploadToCloudinary = (fileBuffer) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: CLOUDINARY_FOLDER,
        resource_type: 'image',
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    stream.end(fileBuffer);
  });

// @desc Upload product images
// @route POST /api/uploads/images
const uploadImages = asyncHandler(async (req, res) => {
  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    res.status(500);
    throw new Error('Cloudinary is not configured');
  }

  if (!req.files || req.files.length === 0) {
    res.status(400);
    throw new Error('Please upload at least one image');
  }

  const uploads = await Promise.all(req.files.map((file) => uploadToCloudinary(file.buffer)));

  res.status(201).json({
    success: true,
    folder: CLOUDINARY_FOLDER,
    images: uploads.map((upload) => ({
      url: upload.secure_url,
      publicId: upload.public_id,
    })),
  });
});

module.exports = {
  uploadImages,
};
