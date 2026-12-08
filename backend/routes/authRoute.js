require("dotenv").config();
const router = require("express").Router();
const passport = require("passport");
const jwt = require("jsonwebtoken");
const User = require("../models/UserModel")

const generateToken = (user) => {
  const accessToken = jwt.sign(
    {
      userId: user._id,
      username: user.name,
      role: user.role,
    },
    process.env.JWT_SECRET_KEY,
    {
      expiresIn: "2hrs",
    }
  );
  return accessToken;
};
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Google OAuth callback URL
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "http://localhost:5173/signup", // Redirect on failure
    session: false
  }),
  (req, res) => {
    if (!req.user) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    // Generate JWT token
    const token = generateToken(req.user);

    // Set the token in an HTTP-only cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // Set to true when using HTTPS
      sameSite: "lax",
    });

    // Send token and user info to the frontend
    res.redirect(`http://localhost:5173/auth-success?token=${token}`);
  }
);

router.get("/google/user", async (req, res) => {
  const token = req.cookies.token || req.query.token; // Get token from cookie or query params

  if (!token) {
    return res.status(401).json({ message: "No authentication token found" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    const userId = decoded.userId;
    const user = await User.findById(userId).select('-password').lean()
    // console.log(user);
    
    res.status(200).json({ user });
    // res.redirect('http://localhost:5173/')
  } catch (error) {
    res.status(403).json({ message: "Invalid or expired token" });
  }
});


// Logout
router.get("/logout", (req, res) => {
  req.logout(() => {
    req.session.destroy((err) => {
      res.redirect("http://localhost:5173/signup"); // Redirect to frontend login page
    });
  });
});

module.exports = router;
