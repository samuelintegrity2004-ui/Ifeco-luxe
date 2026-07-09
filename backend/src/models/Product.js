const mongoose = require('mongoose');
const slugify = require('slugify');

const ReviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, unique: true, index: true },
    sku: { type: String, required: true, unique: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Face Cream',
        'Body Lotion',
        'Serum',
        'Cleanser',
        'Hand Care',
        'Bath & Body',
        'Sun Care',
        'Gift Set',
      ],
    },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    ingredients: [{ type: String }],
    skinType: [
      {
        type: String,
        enum: ['All', 'Dry', 'Oily', 'Combination', 'Sensitive', 'Mature'],
      },
    ],
    benefits: [{ type: String }],
    usage: { type: String, required: true },
    price: { type: Number, required: true },
    discountPrice: { type: Number, default: null },
    images: [{ type: String, required: true }],
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    reviews: [ReviewSchema],
    stock: { type: Number, required: true, default: 0 },
    tags: [{ type: String }],
    isFeatured: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    volume: { type: String, default: '50ml' },
  },
  { timestamps: true }
);

ProductSchema.pre('validate', function (next) {
  if (this.name) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

ProductSchema.index({ name: 'text', shortDescription: 'text', tags: 'text' });

module.exports = mongoose.model('Product', ProductSchema);
