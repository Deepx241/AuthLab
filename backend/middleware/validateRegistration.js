const validateRegistration = (req, res, next) => {

    // Step 1: Extract data from request body
    const { name, email, password } = req.body;

    // Step 2: Check whether fields are provided
    if (typeof name !== "string" || typeof email !== "string" || typeof password !== "string" ||
        !name.trim() || !email.trim() || !password) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    // Step 3: Check email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        return res.status(400).json({
            success: false,
            message: "Invalid email format"
        });
    }

    // Step 4: Check password length
    if (password.length < 8) {
        return res.status(400).json({
            success: false,
            message: "Password must contain at least 8 characters"
        });
    }

    if (Buffer.byteLength(password, "utf8") > 72) {
        return res.status(400).json({
            success: false,
            message: "Password must be no more than 72 bytes."
        });
    }

    // Step 5: Everything is valid
    next();
};

module.exports = validateRegistration;
