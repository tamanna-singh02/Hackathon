const Product = require('../models/Product');

// @desc    Get home page data
// @route   GET /api/home
// @access  Public
exports.getHomeData = async (req, res, next) => {
  try {
    // Get featured products (latest 8 products)
    const featuredProducts = await Product.find({ status: 'available' })
      .sort('-createdAt')
      .limit(8)
      .populate('seller', 'name location');

    // Get products by category
    const categories = [
      'Electronics',
      'Vehicles',
      'Property',
      'Home & Garden',
      'Fashion & Beauty'
    ];

    const productsByCategory = {};

    for (const category of categories) {
      productsByCategory[category] = await Product.find({ 
        category, 
        status: 'available' 
      })
      .limit(4)
      .populate('seller', 'name location');
    }

    res.status(200).json({
      success: true,
      data: {
        featuredProducts,
        productsByCategory
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};