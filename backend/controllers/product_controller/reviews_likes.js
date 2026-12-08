const Review = require("../../models/Product/Reviews");
const Like = require("../../models/Product/Likes");
const Product = require('../../models/Product/ProductModel')

// For reviews on the product(s)
const postReview = async (req, res) => {
  try {
    const productId = req.params.productId;
    const userId = req.user._id;
    const { review, rating } = req.body;

    // Check if the product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    // Create a new review document.
    const newReview = new Review({
      user: userId,
      product: productId,
      review,
      rating,
    });

    await newReview.save();

    return res.status(201).json({
      success: true,
      message: "Review added",
      review: newReview,
    });
  } catch (error) {
    console.error("Error posting review:", error);
    res.status(500).json({
      success: false,
      message: "Something happened! Please try again",
    });
  }
};


const getAllReviews = async (req, res) => {
  try {
    const productId = req.params.productId;
    // Find all reviews for the product
    const reviews = await Review.find({ product: productId }).populate(
      "user",
      "name"
    );
    res.status(201).json({
      success: true,
      message: "Reviews retrieved successfully",
      reviews,
    });
  } catch (error) {
    console.error("Error Occured", error);
    res.status(500).json({
      success: false,
      message: "Something happened! Please try again",
    });
  }
};

// For likes
const productLikes = async (req, res) => {
  try {
    const productId = req.params.productId;
    const userId = req.user._id; // assuming authentication middleware sets req.user

    // Check if the like already exists
    const existingLike = await Like.findOne({
      product: productId,
      user: userId,
    });
    let noOfLikes
    if (existingLike) {
      // If found, remove it (toggle off)
      await Like.deleteOne({ _id: existingLike._id });
      noOfLikes = await Like.countDocuments({product: productId})
      return res.status(200).json({ success: true, message: "Like removed", noOfLikes });
    } else {
      // If not found, create a new like (toggle on)
      const newLike = new Like({ product: productId, user: userId });
      await newLike.save();
      noOfLikes = await Like.countDocuments({product: productId})
      return res.status(201).json({ success: true, message: "Product liked", noOfLikes });
    }
  } catch (error) {
    console.log(error, "An Error Occured");
    res.status(500).json({
      success: false,
      message: "Something Happened. Please try again",
    });
  }
};

module.exports = {
    getAllReviews,
    postReview,
    productLikes,
}