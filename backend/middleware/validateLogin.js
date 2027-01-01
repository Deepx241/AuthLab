const validateLogin = (req, res, next) => {

    // Step 1: Extract login credentials
    const { email, password } = req.body;

    // Step 2: Check whether fields are provided
    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required"
        });
    }

    // Step 3: Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        return res.status(400).json({
            success: false,
            message: "Invalid email format"
        });
    }

    // Step 4: Check password input size
    if (Buffer.byteLength(password, "utf8") > 72) {
        return res.status(400).json({
            success: false,
            message: "Invalid login credentials"
        });
    }

    // Step 5: All validation checks passed
    next();
};

module.exports = validateLogin;
