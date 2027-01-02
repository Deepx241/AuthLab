
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);

const pool = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const jwtRoutes = require("./routes/jwtRoutes");

const app = express();

const frontendOrigin = (process.env.FRONTEND_URL || "http://localhost:3000").replace(/\/$/, "");

// Allow the React frontend to communicate with this backend and receive session cookies.
app.use(cors({
    origin: frontendOrigin,
    credentials: true
}));

app.use(express.json({ limit: "10kb" }));

// Session configuration
app.use(session({
    name: "authlab.sid",

    store: new pgSession({
        pool: pool,
        tableName: "user_sessions",
        createTableIfMissing: true
    }),

    secret: process.env.SESSION_SECRET,

    resave: false,
    saveUninitialized: false,

    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24
    }
}));

// Log incoming requests
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Session authentication routes
app.use("/api/auth", authRoutes);

// JWT authentication routes
app.use("/api/jwt", jwtRoutes);

// Root route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "AuthLab backend is running!"
    });
});

module.exports = app;
