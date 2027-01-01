const testAuth = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Auth API is working!"
    });
};

module.exports = {
    testAuth
};