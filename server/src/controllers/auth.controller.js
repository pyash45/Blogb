// src/controllers/auth.controller.js
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const prisma = require("../prisma/client");
const { signToken } = require("../utils/jwt");
const { sendVerificationEmail } = require("../utils/email");

// ── Register ──────────────────────────────────────────────────────────────────
async function register(req, res) {
  const { username, email, password } = req.body;

  try {
    // Check duplicates
    const existing = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });
    if (existing) {
      const field = existing.email === email ? "Email" : "Username";
      return res.status(409).json({ message: `${field} is already taken.` });
    }

    const hashed = await bcrypt.hash(password, 12);
    const verificationToken = crypto.randomBytes(32).toString("hex");
    const verificationExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 h

    const user = await prisma.user.create({
      data: {
        username,
        email,
        password: hashed,
        verificationToken,
        verificationExpiry,
      },
    });

    await sendVerificationEmail(email, username, verificationToken);

    return res.status(201).json({
      message: "Account created. Check your email to verify your account.",
      userId: user.id,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error." });
  }
}

// ── Verify Email ──────────────────────────────────────────────────────────────
async function verifyEmail(req, res) {
  const { token } = req.query;

  if (!token) return res.status(400).json({ message: "Token is required." });

  try {
    const user = await prisma.user.findFirst({
      where: { verificationToken: token },
    });

    if (!user) return res.status(400).json({ message: "Invalid token." });
    if (user.isVerified)
      return res.status(200).json({ message: "Already verified." });
    if (user.verificationExpiry < new Date())
      return res.status(400).json({ message: "Token has expired." });

    await prisma.user.update({
      where: { id: user.id },
      data: {
        isVerified: true,
        verificationToken: null,
        verificationExpiry: null,
      },
    });

    return res.status(200).json({ message: "Email verified. You can now log in." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error." });
  }
}

// ── Login ─────────────────────────────────────────────────────────────────────
async function login(req, res) {
  const { email, password } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        message: "Please verify your email before logging in.",
      });
    }

    const token = signToken({ id: user.id, role: user.role });

    return res.status(200).json({
      message: "Login successful.",
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error." });
  }
}

// ── Get current user (protected) ──────────────────────────────────────────────
async function getMe(req, res) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        createdAt: true,
        _count: { select: { posts: true } },
      },
    });
    return res.status(200).json({ user });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error." });
  }
}

module.exports = { register, verifyEmail, login, getMe };