import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Cart = () => {
  // State with dynamic cart items
  const [cart, setCart] = useState([
    { id: 1, name: "LCD Monitor", price: 650, quantity: 1, image: "https://via.placeholder.com/60" },
    { id: 2, name: "H1 Gamepad", price: 550, quantity: 2, image: "https://via.placeholder.com/60" },
  ]);

  // Function to update quantity dynamically
  const updateQuantity = (id, type) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: type === "increase" ? item.quantity + 1 : Math.max(1, item.quantity - 1),
            }
          : item
      )
    );
  };

  return (
    <>
      <Header />
      <div className="max-w-6xl mx-auto p-4 sm:p-6 md:pt-24">
        <h2 className="text-2xl font-semibold mb-6">Cart</h2>

        {/* Table Wrapper for Small Screens */}
        <div className="overflow-x-auto">
          <div className="grid grid-cols-4 bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-semibold text-sm min-w-[600px]">
            <div>Product</div>
            <div>Price</div>
            <div>Quantity</div>
            <div>Subtotal</div>
          </div>

          {/* Cart Items */}
          <div className="space-y-4 mt-4 min-w-[600px]">
            {cart.map((item) => (
              <div key={item.id} className="grid grid-cols-4 items-center bg-white shadow-sm rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded" />
                  <span className="font-medium">{item.name}</span>
                </div>
                <div className="text-gray-700">${item.price}</div>
                <div className="flex gap-3 items-center">
                  <button type="button" onClick={() => updateQuantity(item.id, "decrease")}>-</button>
                  <p>{item.quantity}</p>
                  <button type="button" onClick={() => updateQuantity(item.id, "increase")}>+</button>
                </div>
                <div className="font-semibold text-gray-800">${item.price * item.quantity}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row gap-6 mt-6">
          {/* Left: Buttons & Coupon */}
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="border border-gray-500 px-4 py-2 rounded hover:bg-gray-100 w-full sm:w-auto">
                Return To Shop
              </button>
              <button className="border border-gray-500 px-4 py-2 rounded hover:bg-gray-100 w-full sm:w-auto">
                Update Cart
              </button>
            </div>

            {/* Coupon Section */}
            <div className="mt-6 flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="Coupon Code"
                className="border px-4 py-2 rounded w-full sm:w-2/3"
              />
              <button className="bg-[#db4444] text-white px-4 py-2 rounded hover:bg-[#db4444e4] w-full sm:w-auto">
                Apply Coupon
              </button>
            </div>
          </div>

          {/* Right: Cart Summary */}
          <div className="bg-white shadow-lg p-6 rounded-lg border w-full md:w-1/3">
            <h3 className="text-lg font-semibold mb-4">Cart Total</h3>
            <div className="flex justify-between text-gray-700">
              <span>Subtotal:</span>
              <span>${cart.reduce((total, item) => total + (item.price * item.quantity), 0)}</span>
            </div>
            <div className="flex justify-between text-gray-700 mt-2">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between font-semibold text-gray-900 mt-2 border-t pt-2">
              <span>Total:</span>
              <span>${cart.reduce((total, item) => total + item.price * item.quantity, 0)}</span>
            </div>
            <button className="w-full bg-[#db4444] text-white px-4 py-3 rounded-lg mt-4 hover:bg-[#db4444e1]">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Cart;
