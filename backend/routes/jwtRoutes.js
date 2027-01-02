
const express = require("express");
const router = express.Router();

const {
    loginWithJwt,
    getCurrentUserWithJwt
} = require("../controllers/jwtController");

const validateLogin = require("../middleware/validateLogin");
const requireJwtAuth = require("../middleware/requirejwtauth");

// Public route
router.post("/login", validateLogin, loginWithJwt);

// Protected route
router.get("/me", requireJwtAuth, getCurrentUserWithJwt);

module.exports = router;
