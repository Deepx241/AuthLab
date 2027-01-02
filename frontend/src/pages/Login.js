
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("error");
    const [isSubmitting, setIsSubmitting] = useState(false);

    React.useEffect(() => {
        const error = new URLSearchParams(window.location.search).get('google_error');
        const messages = {
            cancelled: 'Google sign-in was cancelled.',
            invalid_response: 'Google did not return a valid sign-in response. Please try again.',
            state: 'Google sign-in could not be verified. Please try again.',
            linked: 'This email is already linked to another Google account.',
            exists: 'This Google account or email is already registered.',
            session: 'We could not create your login session. Please try again.',
            failed: 'Google sign-in could not be completed. Please try again.'
        };
        if (error) {
            setMessage(messages[error] || messages.failed);
            setMessageType('error');
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }, []);

    const startGoogleSignIn = () => {
        const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
        window.location.assign(`${apiUrl.replace(/\/$/, '')}/api/auth/google`);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setIsSubmitting(true);

        try {
           const response = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email.trim(),
                password
            })
        });

            if (response.ok) {
                // Redirect before parsing the response body. A successful
                // status is enough to navigate, even if the body is malformed.
                window.location.assign("/dashboard");
                return;
            }

            const result = await response.json().catch(() => ({}));
            setMessageType("error");
            setMessage(
                result.message ||
                "We could not sign you in. Please check your details."
            );

        } catch (error) {
            setMessageType("error");
            setMessage(
                "Could not connect to the server. Please try again."
            );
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
                            <label
                                htmlFor="email"
                                className="form-label text-light"
                            >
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
                                <label
                                    htmlFor="password"
                                    className="form-label text-light"
                                >
                                    Password
                                </label>

                                <Link
                                    to="/forgot-password"
                                    className="auth-link small"
                                >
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
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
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

                            <label
                                className="form-check-label text-secondary"
                                htmlFor="rememberMe"
                            >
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

                    <div className="d-flex align-items-center gap-3 my-4 text-secondary" aria-hidden="true">
                        <hr className="flex-grow-1" />
                        <span>or</span>
                        <hr className="flex-grow-1" />
                    </div>

                    <button
                        type="button"
                        className="btn btn-outline-light w-100 py-2 fw-semibold"
                        onClick={startGoogleSignIn}
                    >
                        <span className="me-2" aria-hidden="true">G</span>
                        Continue with Google
                    </button>

                    {message && (
                        <div
                            className={`alert ${
                                messageType === "success"
                                    ? "alert-success"
                                    : "alert-danger"
                            } text-center mt-3 mb-0`}
                            role={messageType === "success" ? "status" : "alert"}
                        >
                            {message}
                        </div>
                    )}

                    <div className="text-center mt-4">
                        <span className="text-secondary">
                            Don't have an account?
                        </span>

                        {" "}

                        <Link
                            to="/register"
                            className="auth-link fw-semibold"
                        >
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
