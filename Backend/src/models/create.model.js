const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  image: {
    type: String, // Image URL
    required: true,
  },

  mrp: {
    type: Number,
    required: true,
  },

  salePrice: {
    type: Number,
    required: true,
  },

  category: {
    type: String,
    required: true,
  },

  stock: {
    type: Number,
    default: 0,
  },

  brand: {
    type: String,
  },

  isFeatured: {
    type: Boolean,
    default: false,
  }
}, {
  timestamps: true
});

const createModel = mongoose.model("product", productSchema);
module.exports = createModel