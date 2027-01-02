
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Register() {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('error');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const startGoogleSignIn = () => {
        const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
        window.location.assign(`${apiUrl.replace(/\/$/, '')}/api/auth/google`);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage('');

        if (!name.trim()) {
            setMessage('Please enter your full name.');
            setMessageType('error');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setMessage('Please enter a valid email address.');
            setMessageType('error');
            return;
        }

        if (password.length < 8) {
            setMessage('Your password must be at least 8 characters long.');
            setMessageType('error');
            return;
        }

        if (new TextEncoder().encode(password).length > 72) {
            setMessage('Your password must be no more than 72 bytes.');
            setMessageType('error');
            return;
        }

        if (password !== confirmPassword) {
            setMessage('Your passwords do not match. Please check both fields.');
            setMessageType('error');
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });
            const result = await response.json();
            setMessageType(response.ok ? 'success' : 'error');
            setMessage(response.ok
                ? 'Your account has been created successfully. You can sign in now.'
                : result.message || 'We could not create your account. Please check your details and try again.');
        } catch {
            setMessage('Could not connect to the server. Please try again.');
            setMessageType('error');
        } finally {
            setIsSubmitting(false);
        }
    };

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

                    <form onSubmit={handleSubmit}>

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
                                value={name}
                                onChange={(event) => setName(event.target.value)}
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
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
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
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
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
                                    value={confirmPassword}
                                    onChange={(event) => setConfirmPassword(event.target.value)}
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
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Creating Account...' : 'Create Account'}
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
                            className={`alert ${messageType === 'success' ? 'alert-success' : 'alert-danger'} text-center mt-3 mb-0`}
                            role={messageType === 'success' ? 'status' : 'alert'}
                        >
                            {message}
                        </div>
                    )}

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
