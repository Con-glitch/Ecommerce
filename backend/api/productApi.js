const axios = require("axios");
// const mongoose = require("mongoose");
const Product = require("../models/Product/ProductModel");
const Reviews = require("../models/Product/Reviews");
const fetchProducts = async () => {
  try {
    const res = await axios.get("https://dummyjson.com/products");
    return res.data.products || [];
  } catch (err) {
    console.err("Error fetching dummy data:", err);
  }
};

const insertData = async (req, res) => {
  try {
    const products = await fetchProducts();
    if (products.length === 0) {
      return res.status(401).json({ message: "Products do not exist" });
    }
    const formattedProducts = products.map((p) => {
      return {
        productName: p.title,
        description: p.description,
        images: p.images.map((img) => ({ url: img, publicId: "" })), // ✅ Match schema
        thumbnails: [{ url: p.thumbnail, publicId: "" }], // ✅ Wrap in array
        category: p.category,
        price: p.price,
        stock: p.stock,
      };
    });

    await Product.insertMany(formattedProducts,  { maxTimeMS: 0 });

    const insertedProducts = await Product.find({});
    // Create a map of product titles to their corresponding database _id
    const productIdMap = insertedProducts.reduce((map, product) => {
      map[product.productName] = product._id;
      return map;
    }, {});
    const formattedReviews = products.flatMap((p) =>
      p.reviews.map((r) => ({
        reviewerName: r.reviewerName,
        product: productIdMap[p.title], // ✅ Use map to get product _id
        rating: r.rating,
        review: r.comment,
        date: new Date(r.date),
      }))
    );
    await Reviews.insertMany(formattedReviews, { maxTimeMS: 0 });
    res.status(200).json({
      success: true,
      message: "Data inserted",
    });
  } catch (error) {
    console.error("Error inserting data:", error.message);
    res.status(500).json({
      success: false,
      message: "Something Happened",
      error: error.message,
    });
  }
};

module.exports = { insertData };
