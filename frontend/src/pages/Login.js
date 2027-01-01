
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Login() {

    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="authlab-page auth-page">

            <div className="container">

                {/* Brand */}
                <div className="auth-brand">
                    <Link to="/" className="navbar-brand fw-bold fs-4">
                        <span className="brand-icon">A</span>
                        AuthLab
                    </Link>
                </div>

                {/* Login Card */}
                <div className="auth-card mx-auto">

                    <div className="text-center mb-4">
                        <h2 className="text-white fw-bold mb-2">
                            Welcome back
                        </h2>

                        <p className="text-secondary">
                            Sign in to continue to your account.
                        </p>
                    </div>

                    <form>

                        {/* Email */}
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label text-light">
                                Email address
                            </label>

                            <input
                                type="email"
                                className="form-control auth-input"
                                id="email"
                                placeholder="name@example.com"
                                autoComplete="email"
                            />
                        </div>

                        {/* Password */}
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
                                    type={showPassword ? 'text' : 'password'}
                                    className="form-control auth-input"
                                    id="password"
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>

                        </div>

                        {/* Remember me */}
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

                        {/* Submit */}
                        <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold">
                            Sign In
                        </button>

                    </form>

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
