const FlashSale = require("../../models/Product/FlashSale");

const postFlashSales = async (req, res) => {
  try {
    const { name, startDate, endDate, products } = req.body;

    // Validate discount values
    for (let item of products) {
      if (!item.discount || item.discount < 1 || item.discount > 100) {
        return res.status(400).json({
          message: `Invalid discount for product ${item.productId}. Must be between 1-100%.`,
        });
      }
    }

    // Prevent adding a product that is already in another flash sale
    const activeSales = await FlashSale.find({
      "products.productId": { $in: products.map((p) => p.productId) },
      endDate: { $gt: new Date() }, // Ensure the sale is still active
    });

    if (activeSales.length > 0) {
      return res.status(400).json({
        message: "Some products are already in an active flash sale.",
      });
    }

    // Create and save new flash sale
    const newFlashSale = new FlashSale({ name, startDate, endDate, products });
    await newFlashSale.save();

    res.status(201).json({
      message: "Flash sale created successfully!",
      flashSale: newFlashSale,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

const deleteFlashSales = async (req, res) => {
  try {
    const flashsalesId = req.params.flashsalesId;
    const flashsale = await FlashSale.findById(flashsalesId);
    if (!flashsale) {
      return res.status(404).json({ message: "Flash sale not found." });
    }
    // Delete the flash sale and its products
    await FlashSale.findByIdAndDelete(flashsalesId);
    res.status(200).json({
      success: true,
      message: "Flash sale deleted successfully!",
    });
  } catch (error) {
    console.error("Error Occured", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const removeProductFromFlashSale = async (req, res) => {
  try {
    const { flashsalesId, productId } = req.params;

    const updatedFlashSale = await FlashSale.findByIdAndUpdate(
      flashsalesId,
      { $pull: { products: { productId } } }, // Removes only the specific product
      { new: true }
    );

    if (!updatedFlashSale) {
      return res.status(404).json({ message: "Flash sale not found." });
    }

    res.status(200).json({
      success: true,
      message: "Product removed from flash sale.",
      flashSale: updatedFlashSale,
    });
  } catch (error) {
    console.error("Error Occurred", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getFlashSales = async (req, res) => {
  try {
    const flashsales = await FlashSale.find({});
    if (!flashsales) {
      return res.status(404).json({
        success: false,
        message: "Not found",
      });
    }
    return res.status(200).json({
        success: true,
        message: "Flashsales retrieved successfully"
    })
  } catch (error) {
    console.error("Error Occured:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  postFlashSales,
  deleteFlashSales,
  removeProductFromFlashSale,
  getFlashSales
};
