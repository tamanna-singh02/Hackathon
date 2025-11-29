const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
    min: [0, 'Price cannot be negative']
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: [
      'Electronics',
      'Vehicles',
      'Property',
      'Home & Garden',
      'Fashion & Beauty',
      'Hobbies & Sports',
      'Jobs',
      'Business & Services',
      'Education',
      'Other'
    ]
  },
  condition: {
    type: String,
    required: true,
    enum: ['New', 'Used', 'Refurbished']
  },
  images: [{
    type: String
  }],
  location: {
    type: String,
    required: [true, 'Please add location']
  },
  seller: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['available', 'sold'],
    default: 'available'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Product', productSchema);