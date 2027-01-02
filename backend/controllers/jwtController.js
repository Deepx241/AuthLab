
const jwt = require("jsonwebtoken");
const pool = require("../config/db");

const { comparePassword } = require("../services/passwordService");

// JWT LOGIN
const loginWithJwt = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Find the user in PostgreSQL.
        const result = await pool.query(
            `SELECT id, name, email, password_hash
             FROM users
             WHERE email = $1`,
            [normalizedEmail]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        const user = result.rows[0];

        // Verify the submitted password.
        const passwordMatches = await comparePassword(
            password,
            user.password_hash
        );

        if (!passwordMatches) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        // Create a signed JWT after successful authentication.
        const token = jwt.sign(
            {},
            process.env.JWT_SECRET,
            {
                algorithm: "HS256",
                subject: String(user.id),
                expiresIn: process.env.JWT_EXPIRES_IN || "15m"
            }
        );

        return res.status(200).json({
            success: true,
            message: "JWT login successful.",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("JWT login error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong during JWT login."
        });
    }
};


// GET CURRENT USER USING JWT
const getCurrentUserWithJwt = async (req, res) => {
    try {
        // The JWT middleware has already verified the token.
        // req.user.id comes from the token's subject claim.
        const result = await pool.query(
            `SELECT id, name, email, created_at
             FROM users
             WHERE id = $1`,
            [req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: "User account no longer exists."
            });
        }

        return res.status(200).json({
            success: true,
            user: result.rows[0]
        });

    } catch (error) {
        console.error("JWT current-user error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Could not retrieve the current user."
        });
    }
};


module.exports = {
    loginWithJwt,
    getCurrentUserWithJwt
};
