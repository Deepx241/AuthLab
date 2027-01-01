
import React from 'react';
import { Link } from 'react-router-dom';

function Landing() {
    const features = [
        {
            icon: '🔐',
            title: 'Secure Authentication',
            description:
                'Protect user accounts with secure login, password hashing and reliable identity verification.'
        },
        {
            icon: '⚡',
            title: 'Seamless Access',
            description:
                'Deliver smooth and reliable access experiences with modern authentication and session management.'
        },
        {
            icon: '🛡️',
            title: 'Advanced Security',
            description:
                'Strengthen application security with multi-factor authentication, authorization and token protection.'
        }
    ];

    return (
        <div className="authlab-page">

            {/* Navbar */}
            <nav className="navbar navbar-expand-lg navbar-dark py-3">
                <div className="container">
                    <Link className="navbar-brand fw-bold fs-4" to="/">
                        <span className="brand-icon">A</span>
                        AuthLab
                    </Link>

                    <div className="ms-auto d-flex gap-2">
                        <Link to="/login" className="btn btn-outline-light px-4">
                            Sign In
                        </Link>

                        <Link to="/register" className="btn btn-primary px-4">
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="container hero-section text-center">

                <span className="hero-badge mb-4">
                    <span className="status-dot"></span>
                    Security built for modern applications
                </span>

                <h1 className="display-3 fw-bold text-white mb-4">
                    Identity and Access.
                    <br />
                    <span className="hero-highlight">
                        Made Secure.
                    </span>
                </h1>

                <p className="lead text-secondary mx-auto hero-description mb-5">
                    A modern authentication platform designed to make
                    application access secure, reliable and effortless.
                    Protect accounts and manage access with confidence.
                </p>

                <div className="d-flex justify-content-center gap-3 flex-wrap">
                    <Link to="/register" className="btn btn-primary btn-lg px-4">
                        Create Your Account →
                    </Link>

                    <Link to="/login" className="btn btn-outline-light btn-lg px-4">
                        Sign In
                    </Link>
                </div>

                <p className="hero-note mt-4">
                    Secure access. Simple experience. Built for everyone.
                </p>

            </section>

            {/* Features */}
            <section className="container features-section">

                <div className="text-center mb-5">
                    <span className="section-label">CAPABILITIES</span>

                    <h2 className="text-white fw-bold mt-2">
                        Security without complexity.
                    </h2>

                    <p className="text-secondary mt-3">
                        Everything you need for a secure and seamless access experience.
                    </p>
                </div>

                <div className="row g-4">
                    {features.map((feature, index) => (
                        <div className="col-md-4" key={index}>
                            <div className="card feature-card h-100">
                                <div className="card-body p-4">

                                    <div className="feature-icon mb-4">
                                        {feature.icon}
                                    </div>

                                    <h5 className="text-white fw-semibold mb-3">
                                        {feature.title}
                                    </h5>

                                    <p className="text-secondary mb-0">
                                        {feature.description}
                                    </p>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </section>

            {/* CTA */}
            <section className="container">
                <div className="cta-section text-center">
                    <h2 className="text-white fw-bold mb-3">
                        Your security starts here.
                    </h2>

                    <p className="text-secondary mb-4">
                        Create your account and experience a better way to manage access.
                    </p>

                    <Link to="/register" className="btn btn-primary px-4 py-2">
                        Get Started →
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="container footer-section">
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                    <span className="text-white fw-bold">
                        AuthLab
                    </span>

                    <span className="text-secondary small">
                        © 2027 AuthLab. All rights reserved.
                    </span>
                </div>
            </footer>

        </div>
    );
}

export default Landing;
