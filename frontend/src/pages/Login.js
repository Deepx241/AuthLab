
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("error");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        setIsSubmitting(true);
        try {
            const response = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: email.trim(), password })
            });
            const result = await response.json();

            setMessageType(response.ok ? "success" : "error");
            setMessage(response.ok
                ? `Welcome back, ${result.user?.name || "you"}! You are signed in.`
                : result.message || "We could not sign you in. Please check your details and try again.");
        } catch {
            setMessageType("error");
            setMessage("Could not connect to the server. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="authlab-page auth-page">

            <div className="container">

                <div className="auth-brand">
                    <Link to="/" className="navbar-brand fw-bold fs-4">
                        <span className="brand-icon">A</span>
                        AuthLab
                    </Link>
                </div>

                <div className="auth-card mx-auto">

                    <div className="text-center mb-4">
                        <h2 className="text-white fw-bold mb-2">
                            Welcome back
                        </h2>

                        <p className="text-secondary">
                            Sign in to continue to your account.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">
                            <label htmlFor="email" className="form-label text-light">
                                Email address
                            </label>

                            <input
                                type="email"
                                className="form-control auth-input"
                                id="email"
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">

                            <div className="d-flex justify-content-between">
                                <label htmlFor="password" className="form-label text-light">
                                    Password
                                </label>

                                <Link to="/forgot-password" className="auth-link small">
                                    Forgot password?
                                </Link>
                            </div>

                            <div className="password-wrapper">

                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="form-control auth-input"
                                    id="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>

                            </div>
                        </div>

                        <div className="form-check mb-4">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                id="rememberMe"
                            />

                            <label className="form-check-label text-secondary" htmlFor="rememberMe">
                                Remember me
                            </label>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100 py-2 fw-semibold"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Signing In..." : "Sign In"}
                        </button>

                    </form>

                    {message && (
                        <div
                            className={`alert ${messageType === "success" ? "alert-success" : "alert-danger"} text-center mt-3 mb-0`}
                            role={messageType === "success" ? "status" : "alert"}
                        >
                            {message}
                        </div>
                    )}

                    <div className="text-center mt-4">
                        <span className="text-secondary">
                            Don't have an account?
                        </span>

                        {' '}

                        <Link to="/register" className="auth-link fw-semibold">
                            Create account
                        </Link>
                    </div>

                </div>

                <p className="text-center text-secondary small mt-4">
                    © 2027 AuthLab. All rights reserved.
                </p>

            </div>

        </div>
    );
}

export default Login;
