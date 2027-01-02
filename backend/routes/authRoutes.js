
const express = require("express");
const router = express.Router();

const {
    register,
    login,
    getCurrentUser,
    logout
} = require("../controllers/authController");

const {
    startGoogleAuth,
    handleGoogleCallback
} = require("../controllers/googleAuthController");

const validateRegistration = require("../middleware/validateRegistration");
const validateLogin = require("../middleware/validateLogin");
const requireAuth = require("../middleware/requireAuth");

// Public routes
router.post("/register", validateRegistration, register);
router.post("/login", validateLogin, login);

// Google OAuth routes
router.get("/google", startGoogleAuth);
router.get("/google/callback", handleGoogleCallback);

// Protected routes
router.get("/me", requireAuth, getCurrentUser);
router.post("/logout", requireAuth, logout);

module.exports = router;
