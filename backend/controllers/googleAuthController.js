
const crypto = require("crypto");
const { OAuth2Client } = require("google-auth-library");

const pool = require("../config/db");
const { hashPassword } = require("../services/passwordService");

const frontendUrl = () => (process.env.FRONTEND_URL || "http://localhost:3000").replace(/\/$/, "");

const redirectToFrontend = (res, path, params = {}) => {
    const url = new URL(path, `${frontendUrl()}/`);
    Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
    return res.redirect(url.toString());
};

const googleClient = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_CALLBACK_URL
);

// Start Google authentication
const startGoogleAuth = (req, res) => {
    try {
        if (
            !process.env.GOOGLE_CLIENT_ID ||
            !process.env.GOOGLE_CLIENT_SECRET ||
            !process.env.GOOGLE_CALLBACK_URL
        ) {
            return res.status(500).json({
                success: false,
                message: "Google OAuth is not configured correctly."
            });
        }

        const state = crypto.randomBytes(32).toString("hex");
        const codeVerifier = crypto.randomBytes(32).toString("base64url");

        const codeChallenge = crypto
            .createHash("sha256")
            .update(codeVerifier)
            .digest("base64url");

        req.session.googleOAuth = {
            state,
            codeVerifier
        };

        req.session.save((error) => {
            if (error) {
                console.error("Session save error:", error.message);

                return res.status(500).json({
                    success: false,
                    message: "Could not start Google authentication."
                });
            }

            const authorizationUrl = googleClient.generateAuthUrl({
                response_type: "code",
                scope: ["openid", "email", "profile"],
                state,
                code_challenge: codeChallenge,
                code_challenge_method: "S256"
            });

            return res.redirect(authorizationUrl);
        });
    } catch (error) {
        console.error("Google OAuth start error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Could not start Google authentication."
        });
    }
};

// Find an existing user or create a new Google user
const findOrCreateGoogleUser = async (googleProfile) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // First, check whether this Google account is already linked.
        const googleUserResult = await client.query(
            `SELECT id, name, email, google_id
             FROM users
             WHERE google_id = $1`,
            [googleProfile.googleId]
        );

        if (googleUserResult.rows.length > 0) {
            await client.query("COMMIT");
            return googleUserResult.rows[0];
        }

        // Check whether an AuthLab account already exists with this email.
        const emailResult = await client.query(
            `SELECT id, name, email, google_id
             FROM users
             WHERE email = $1
             FOR UPDATE`,
            [googleProfile.email]
        );

        if (emailResult.rows.length > 0) {
            const existingUser = emailResult.rows[0];

            // Never overwrite a different Google account's linkage.
            if (
                existingUser.google_id &&
                existingUser.google_id !== googleProfile.googleId
            ) {
                await client.query("ROLLBACK");
                throw new Error("GOOGLE_ACCOUNT_ALREADY_LINKED");
            }

            // Link the verified Google identity to the existing account.
            const updatedResult = await client.query(
                `UPDATE users
                 SET google_id = $1
                 WHERE id = $2
                 RETURNING id, name, email, google_id`,
                [googleProfile.googleId, existingUser.id]
            );

            await client.query("COMMIT");
            return updatedResult.rows[0];
        }

        // Create a new account.
        // A random password means the user cannot log in with a guessed password.
        const randomPassword = crypto.randomBytes(32).toString("hex");
        const passwordHash = await hashPassword(randomPassword);

        const newUserResult = await client.query(
            `INSERT INTO users (name, email, password_hash, google_id)
             VALUES ($1, $2, $3, $4)
             RETURNING id, name, email, google_id`,
            [
                googleProfile.name,
                googleProfile.email,
                passwordHash,
                googleProfile.googleId
            ]
        );

        await client.query("COMMIT");
        return newUserResult.rows[0];

    } catch (error) {
        try {
            await client.query("ROLLBACK");
        } catch (rollbackError) {
            console.error("Transaction rollback error:", rollbackError.message);
        }

        throw error;
    } finally {
        client.release();
    }
};

// Handle Google's callback
const handleGoogleCallback = async (req, res) => {
    try {
        const { code, state, error } = req.query;

        if (error) {
            return redirectToFrontend(res, "/login", { google_error: "cancelled" });
        }

        if (!code || !state) {
            return redirectToFrontend(res, "/login", { google_error: "invalid_response" });
        }

        const savedOAuth = req.session.googleOAuth;

        if (!savedOAuth || savedOAuth.state !== state) {
            return redirectToFrontend(res, "/login", { google_error: "state" });
        }

        const codeVerifier = savedOAuth.codeVerifier;

        delete req.session.googleOAuth;

        const { tokens } = await googleClient.getToken({
            code,
            codeVerifier,
            redirect_uri: process.env.GOOGLE_CALLBACK_URL
        });

        if (!tokens.id_token) {
            return redirectToFrontend(res, "/login", { google_error: "failed" });
        }

        // Verify the ID token before trusting any profile information.
        const ticket = await googleClient.verifyIdToken({
            idToken: tokens.id_token,
            audience: process.env.GOOGLE_CLIENT_ID
        });

        const payload = ticket.getPayload();

        if (
            !payload ||
            !payload.sub ||
            !payload.email ||
            payload.email_verified !== true
        ) {
            return redirectToFrontend(res, "/login", { google_error: "failed" });
        }

        const googleProfile = {
            googleId: payload.sub,
            name: payload.name || payload.email.split("@")[0],
            email: payload.email.trim().toLowerCase()
        };

        // Find or create the corresponding AuthLab account.
        const user = await findOrCreateGoogleUser(googleProfile);

        // Regenerate the session ID after successful authentication.
        req.session.regenerate((error) => {
            if (error) {
                console.error("Session regeneration error:", error.message);
                return redirectToFrontend(res, "/login", { google_error: "session" });
            }

            req.session.user = {
                id: user.id,
                name: user.name,
                email: user.email
            };

            req.session.save((saveError) => {
                if (saveError) {
                    console.error("Session save error:", saveError.message);
                    return redirectToFrontend(res, "/login", { google_error: "session" });
                }
                return redirectToFrontend(res, "/dashboard");
            });
        });

    } catch (error) {
        if (error.message === "GOOGLE_ACCOUNT_ALREADY_LINKED") {
            return redirectToFrontend(res, "/login", { google_error: "linked" });
        }

        if (error.code === "23505") {
            return redirectToFrontend(res, "/login", { google_error: "exists" });
        }

        console.error("Google OAuth callback error:", error.message);

        return redirectToFrontend(res, "/login", { google_error: "failed" });
    }
};

module.exports = {
    startGoogleAuth,
    handleGoogleCallback
};
