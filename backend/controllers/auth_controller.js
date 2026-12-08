require("dotenv").config();
const UserModel = require("../models/UserModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
// const { check, validationResult } = require("express-validator");

const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields",
      });
    } else if (!/^[a-zA-Z\s]+$/.test(name)) {
      return res.status(400).json({
        success: false,
        message: "Name should only contain letters",
      });
    } else if (
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid email",
      });
    } else if (
      !/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@#$%^&*_])[A-Za-z\d@#$%^&*_]{8,}$/.test(
        password
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Password should only contain letters, numbers, @, #, $, %, ^",
      });
    }
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = new UserModel({
      name,
      email,
      password: hashedPassword,
      role: role || "user",
    });

    await user.save();
    const accessToken = jwt.sign(
      {
        userId: user._id,
        username: user.name,
        role: user.role,
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "24h",
      }
    );
    const userData = {
      userId: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    };
    res.status(201).json({
      success: true,
      message: "User created successfully",
      accessToken,
      userData
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false, 
      message: "Internal Server Error",
      error,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is empty ",
      });
    } else if (!password) {
      return res.status(400).json({
        success: false,
        message: "Password is empty ",
      });
    }
    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({
        success: false,
        message: "Password do not match",
      });
    }

    const accessToken = jwt.sign(
      {
        userId: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "24h",
      }
    );
    const userData = {
      userId: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    };
    return res.status(200).json({
      success: true,
      message: "Logged in successfully",
      accessToken,
      userData,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getUser = async (req, res) => {
  try {
    const userId = req.user._id;
    console.log(userId);
    const user = await UserModel.findById(userId).select("-password -resetToken -expireToken");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "User found",
      user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something Happened! Please try again",
    });
  }
};

const changePassword = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { oldPassword, newPassword } = req.body;
    const user = await UserModel.findById(userId);
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User do not exist ",
      });
    }
    const passwordMatch = await bcrypt.compare(oldPassword, user.password);
    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Password do not match",
      });
    }

    const newPass = await bcrypt.hash(newPassword, bcrypt.genSalt(10));
    user.password = newPass;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something Happened. Please try again",
    });
  }
};

const forgotPassword = async(req, res) => {
  try {
    const { email } = req.body;
    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User do not exist",
      });
    }
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY,
      { expiresIn: "1min" });
    user.resetToken = token;
    user.expireToken = Date.now() + ( 10 * 60 * 1000 );
    await user.save();
    res.status(200).json({
      success: true,
      message: "Reset link sent to your email",
      redirectUrl: `/reset-password/${token}`
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something Happened. Please try again",
    });
  }
};

const resetPassword = async (req, res)=>{
  try {
    const { token } = req.params;
    const {password} = req.body;
    if(!token || typeof token !== "string"){
      return res.status(400).json({
        success: false,
        message: "Token is invalid",
      });
    }
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
    const user = await UserModel.findOne({ _id: decodedToken.userId });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User do not exist",
      });
    }
    if(user.expireToken < Date.now()){
      return res.status(400).json({
        success: false,
        message: "Token has expired",
        redirectUrl: "/forgot-password"
      });
    }
    if(!password){
      return res.status(400).json({message: "Fill in the password field"})
    }else if(!/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@#$%^&*_])[A-Za-z\d@#$%^&*_]{8,}$/.test( password)){
      return res.status(400).json({message: "Password must contain letters, symbols and numbers"})
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)
    user.password = hashedPassword
    user.resetToken = undefined;
    user.expireToken = undefined;
    await user.save()
    res.status(200).json({
      success: true,
      message: "Password reset successfully",
      redirectUrl: "/signup"
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something Happened. Please try again",
    });
  }
}

module.exports = {
  registerUser,
  loginUser,
  changePassword,
  getUser,
  forgotPassword,
  resetPassword
};
