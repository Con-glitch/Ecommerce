const express = require('express')
const { getUser, loginUser, registerUser, forgotPassword, resetPassword } = require("../controllers/auth_controller")
const { authenticate } = require('../middlewares/authentication')
const router = express.Router()

router.post("/register", registerUser)
router.post("/login", loginUser)
router.get("/get-user", authenticate, getUser)
router.post("/forgot-password", forgotPassword)
router.post("/reset-password/:token", resetPassword)


module.exports = router