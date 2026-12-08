const mongoose = require("mongoose");

const FlashSaleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    products: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        discount: { type: Number, required: true, min: 1, max: 100 }, // Discount in percentage
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("FlashSale", FlashSaleSchema);
