const Product = require("../../models/Product/ProductModel");
const uploadToCloudinary = require("../../helpers/cloudinary_helper");
const FlashSales = require("../../models/Product/FlashSale");
const Reviews = require("../../models/Product/Reviews");
const post_product = async (req, res) => {
  try {
    const { productName, description, category, price, stock } = req.body;
    if (!productName || !description || !category || !price || !stock) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields",
      });
    }
    // Process Thumbnails Upload
    const thumbnailFiles = req.files.thumbnails || [];
    const uploadedThumbnails = await Promise.all(
      thumbnailFiles.map((file) => uploadToCloudinary(file.path))
    );

    // Process Images Upload
    const imageFiles = req.files.images;
    if (!imageFiles || imageFiles === 0){
      return res.status(400).json({
        success: false,
        message: "Upload product images",
      });
    }
    const uploadedImages = await Promise.all(
      imageFiles.map((file) => uploadToCloudinary(file.path))
    );

    const newProduct = new Products({
      productName,
      description,
      images: uploadedImages,
      thumbnails: uploadedThumbnails,
      category,
      price,
      stock,
    });
    await newProduct.save();

    res.status(201).json({
      success: true,
      message: "Product uploaded successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Something Happen! Please try again",
    });
  }
};


const getProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const product = await Product.findById(productId);
    const productDetails = [];
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    const reviews = await Reviews.find({ product: productId });
    const totalReviews = reviews.length;
    let averageRating = 0;
    if (totalReviews > 0) {
      const sumRatings = reviews.reduce((acc, r) => acc + r.rating, 0);
      averageRating = sumRatings / totalReviews;
    }
    productDetails.push({
      productName: product.productName,
      description: product.description,
      images: product.images,
      thumbnails: product.thumbnails,
      category: product.category,
      price: product.price,
      stock: product.stock,
      averageRating: Number(averageRating.toFixed(1)),
      totalReviews,
      reviews
    })
    res.status(200).json({
      success: true,
      message: "Product retrieved successfully",
      product: productDetails,
    });
  } catch (error) {
    console.log(error, "An error occured");
    res.status(500).json({
      success: false,
      message: "Something happened! Please try again",
    });
  }
};



const getAllProducts = async (req, res) => {
  try {
    // 1. Fetch all products
    const products = await Product.find({});

    const now = new Date();
    const productCards = [];

    // 2. Loop through each product
    for (const product of products) {
      // -- A. Check for an active flash sale --
      const flashSale = await FlashSales.findOne({
        product: product._id,
        flashsaleStatus: 'active',
        flashsaleStartDate: { $lte: now },
        flashsaleEndDate: { $gte: now }
      });

      let finalPrice = product.price;
      let discountPercent = 0;

      // If there's an active flash sale, use its price and discount
      if (flashSale) {
        finalPrice = flashSale.flashsalePrice;
        discountPercent = flashSale.discount;
      }

      // -- B. Compute average rating and review count --
      const reviews = await Reviews.find({ product: product._id });
      const totalReviews = reviews.length;

      let averageRating = 0;
      if (totalReviews > 0) {
        const sumRatings = reviews.reduce((acc, r) => acc + r.rating, 0);
        averageRating = sumRatings / totalReviews;
      }

      productCards.push({
        _id: product._id,
        productName: product.productName,
        description: product.description,
        images: product.images,  // or thumbnails, whichever you need
        category: product.category,
        basePrice: product.price,
        finalPrice,
        discountPercent,
        averageRating: Number(averageRating.toFixed(1)), // e.g., 4.5
        totalReviews,
      });
    }

    // 3. Return all product cards
    return res.status(200).json({
      success: true,
      products: productCards
    });
  } catch (error) {
    console.error("Error fetching product cards:", error);
    return res.status(500).json({
      success: false,
      message: "An error occurred while fetching products."
    });
  }
};
const getProductCategory = async (req, res) => {
  try {
    const category = req.params.category.toLowerCase();
    // -- A. Fetch products by category --
    const products = await Product.find({ category: category });
    if (!products || products.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Products not found",
      });
    }
    // -- B. Compute average rating and review count --
    const productCards = [];
    for (const product of products) {
      const reviews = await Reviews.find({ product: product._id });
      const totalReviews = reviews.length;
      let averageRating = 0;
      if (totalReviews > 0) {
        const sumRatings = reviews.reduce((acc, r) => acc + r.rating,
          0
        );
        averageRating = sumRatings / totalReviews;
      }
      // 1. Compute final price and discount percent
      const discountPercent = product.discountPercent;
      const basePrice = product.price;
      const finalPrice = basePrice - (basePrice * discountPercent) / 100 || product.price;

      // 2. Create product card
      productCards.push({
        id: product._id,
        name: product.productName,
        description: product.description,
        image: product.thumbnails,
        price: finalPrice,
        discountPercent,
        averageRating: Number(averageRating.toFixed(1)),
        totalReviews,
        category: product.category
      });
    }
    res.status(200).json({
      success: true,
      message: "Products retrieved successfully",
      products: productCards,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Something Happen! Please try again",
    });
    
  }
}

module.exports = {
  post_product,
  getAllProducts,
  getProduct,
  getProductCategory
};
