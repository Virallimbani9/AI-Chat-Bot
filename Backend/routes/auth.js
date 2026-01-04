const express = require("express");
const router = express.Router();
const { body } = require('express-validator');
const {
  register,
  login,
  getCurrentUser,
} = require("../controller/authController.js");
const auth = require("../middleware/auth.js");



const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];


const loginValidation = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];


router.post("/register", registerValidation, register);
router.post("/login", loginValidation, login);
router.get("/getCurrentUser", auth, getCurrentUser);

module.exports = router;
