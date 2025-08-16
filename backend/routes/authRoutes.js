const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { signup, login, getMe } = require("../controllers/authController");
const { protect, requireAuth } = require('../middlewares/authMiddleware');




// Signup
router.post(
  '/signup',
  [body('email').isEmail(), body('password').isLength({ min: 6 })],
  signup
);

// Login
router.post(
  '/login',
  [body('email').isEmail(), body('password').exists()],
  login
);

router.get('/me', protect, getMe);

module.exports = router;
