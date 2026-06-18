// src/routes/auth.routes.js
const express = require("express");
const { body, validationResult } = require("express-validator");
const { register, verifyEmail, login, getMe } = require("../controllers/auth.controller");
const { protect } = require("../middleware/auth");

const router = express.Router();

// Reusable validation error responder
function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
}

// POST /api/auth/register
router.post(
  "/register",
  [
    body("username").trim().isLength({ min: 3 }).withMessage("Username must be at least 3 characters."),
    body("email").isEmail().normalizeEmail().withMessage("Invalid email."),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters."),
  ],
  validate,
  register
);

// GET /api/auth/verify-email?token=xxx
router.get("/verify-email", verifyEmail);

// POST /api/auth/login
router.post(
  "/login",
  [
    body("email").isEmail().normalizeEmail().withMessage("Invalid email."),
    body("password").notEmpty().withMessage("Password is required."),
  ],
  validate,
  login
);

// GET /api/auth/me  (protected)
router.get("/me", protect, getMe);

module.exports = router;