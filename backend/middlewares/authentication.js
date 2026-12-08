require("dotenv").config();
const jwt = require("jsonwebtoken");
const User = require("../models/UserModel");

const authenticate = async (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: "No token provided",
    });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "Token missing or invalid." });
  }
  
  try {
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
    const user = await User.findById(decodedToken.userId).select("-password -resetToken -expireToken");
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    
    req.user = user;
    next();
  } catch (err) {
    console.error(err);
    
    // Handle different error cases
    if (err instanceof jwt.TokenExpiredError) {
      // For API requests, return JSON response
      if (req.xhr || req.headers.accept?.includes('application/json')) {
        return res.status(401).json({ 
          success: false, 
          message: "Session expired. Please log in again.",
          redirect: '/login' // Frontend can use this to redirect
        });
      }
      // For regular page requests, redirect directly
      return res.redirect('/login');
    }
    
    if (err instanceof jwt.JsonWebTokenError) {
      // Invalid token
      if (req.xhr || req.headers.accept?.includes('application/json')) {
        return res.status(401).json({ 
          success: false, 
          message: "Invalid token. Please log in again.",
          redirect: '/login'
        });
      }
      return res.redirect('/login');
    }
    
    // Other errors
    return res.status(500).json({ 
      success: false, 
      message: "Authentication failed" 
    });
  }
};

module.exports = { authenticate };