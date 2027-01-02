
const jwt = require("jsonwebtoken");

const requireJwtAuth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // Expected format: Bearer <token>
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access token is required."
            });
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Access token is missing."
            });
        }

        // Verify signature and expiration.
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ["HS256"]
            }
        );

        // Attach authenticated identity to the request.
        req.user = {
            id: Number(decoded.sub)
        };

        next();

    } catch (error) {
        if (
            error.name === "TokenExpiredError" ||
            error.name === "JsonWebTokenError" ||
            error.name === "NotBeforeError"
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired access token."
            });
        }

        console.error("JWT authentication error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Authentication could not be completed."
        });
    }
};

module.exports = requireJwtAuth;
