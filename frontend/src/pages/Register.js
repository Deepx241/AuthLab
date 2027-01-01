
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Register() {

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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

                {/* Register Card */}
                <div className="auth-card mx-auto">

                    <div className="text-center mb-4">
                        <h2 className="text-white fw-bold mb-2">
                            Create your account
                        </h2>

                        <p className="text-secondary">
                            Join us and get started today.
                        </p>
                    </div>

                    <form>

                        {/* Full Name */}
                        <div className="mb-3">
                            <label htmlFor="fullName" className="form-label text-light">
                                Full name
                            </label>

                            <input
                                type="text"
                                className="form-control auth-input"
                                id="fullName"
                                placeholder="Enter your full name"
                                autoComplete="name"
                            />
                        </div>

                        {/* Email */}
                        <div className="mb-3">
                            <label htmlFor="registerEmail" className="form-label text-light">
                                Email address
                            </label>

                            <input
                                type="email"
                                className="form-control auth-input"
                                id="registerEmail"
                                placeholder="name@example.com"
                                autoComplete="email"
                            />
                        </div>

                        {/* Password */}
                        <div className="mb-3">
                            <label htmlFor="registerPassword" className="form-label text-light">
                                Password
                            </label>

                            <div className="password-wrapper">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    className="form-control auth-input"
                                    id="registerPassword"
                                    placeholder="Create a password"
                                    autoComplete="new-password"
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

                        {/* Confirm Password */}
                        <div className="mb-3">
                            <label htmlFor="confirmPassword" className="form-label text-light">
                                Confirm password
                            </label>

                            <div className="password-wrapper">
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    className="form-control auth-input"
                                    id="confirmPassword"
                                    placeholder="Confirm your password"
                                    autoComplete="new-password"
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowConfirmPassword(!showConfirmPassword)
                                    }
                                >
                                    {showConfirmPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        {/* Terms */}
                        <div className="form-check mb-4">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                id="terms"
                            />

                            <label className="form-check-label text-secondary" htmlFor="terms">
                                I agree to the Terms and Conditions.
                            </label>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="btn btn-primary w-100 py-2 fw-semibold"
                        >
                            Create Account
                        </button>

                    </form>

                    <div className="text-center mt-4">
                        <span className="text-secondary">
                            Already have an account?
                        </span>

                        {' '}

                        <Link to="/login" className="auth-link fw-semibold">
                            Sign in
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

export default Register;
