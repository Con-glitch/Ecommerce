const Cart = require("../models/cart");
const Product = require("../models/product");

// Add item to cart
const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    // Fetch product details
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Calculate final price after discount
    const finalPrice = product.price - (product.discount || 0);
    const subtotal = finalPrice * quantity;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, products: [], totalAmount: 0 });
    }

    // Check if product is already in cart
    const existingProduct = cart.products.find((item) => item.productId.equals(productId));

    if (existingProduct) {
      existingProduct.quantity += quantity;
      existingProduct.subtotal += subtotal;
    } else {
      cart.products.push({
        productId,
        name: product.name,
        imageUrl: product.imageUrl,
        price: product.price,
        discount: product.discount,
        finalPrice,
        quantity,
        subtotal,
      });
    }

    // Update total amount
    cart.totalAmount = cart.products.reduce((acc, item) => acc + item.subtotal, 0);

    await cart.save();
    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

// Get user cart
const getCart = async (req, res) => {
  try {
    const { userId } = req.params;
    const cart = await Cart.findOne({ userId }).populate("products.productId");

    if (!cart) return res.status(404).json({ message: "Cart is empty" });

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

// Update cart item quantity
const updateCartItem = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    const cart = await Cart.findOne({ userId });

    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const product = cart.products.find((item) => item.productId.equals(productId));

    if (!product) return res.status(404).json({ message: "Product not in cart" });

    product.quantity = quantity;
    product.subtotal = product.finalPrice * quantity;

    // Recalculate total
    cart.totalAmount = cart.products.reduce((acc, item) => acc + item.subtotal, 0);

    await cart.save();
    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

// Remove item from cart
const removeFromCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;
    const cart = await Cart.findOne({ userId });

    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.products = cart.products.filter((item) => !item.productId.equals(productId));

    // Update total amount
    cart.totalAmount = cart.products.reduce((acc, item) => acc + item.subtotal, 0);

    await cart.save();
    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

// Clear cart
const clearCart = async (req, res) => {
  try {
    const { userId } = req.body;
    await Cart.findOneAndDelete({ userId });
    res.status(200).json({ message: "Cart cleared" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

module.exports = {
    getCart,
    addToCart,
    removeFromCart,
    clearCart,
    updateCartItem
}
