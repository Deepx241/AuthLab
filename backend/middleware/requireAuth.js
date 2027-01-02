const requireAuth = (req, res, next) => {

    if (!req.session || !req.session.user) {
        return res.status(401).json({
            success: false,
            message: "You must be logged in to access this resource."
        });
    }

    // Attach the authenticated user to the request.
    req.user = req.session.user;

    next();
};

module.exports = requireAuth;