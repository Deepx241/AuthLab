
import React from "react";
import { Link, useHistory } from "react-router-dom";

function Dashboard() {
    const history = useHistory();

    // Temporary logout navigation.
    // We'll connect this to the backend session logout API later.
    const handleLogout = () => {
        history.push("/login");
    };

    return (
        <div className="authlab-page min-vh-100">

            {/* Navigation */}
            <nav className="navbar navbar-dark border-bottom border-secondary py-3">
                <div className="container">

                    <Link to="/" className="navbar-brand fw-bold fs-4">
                        <span className="brand-icon">A</span>
                        AuthLab
                    </Link>

                    <div className="d-flex align-items-center gap-3">
                        <span className="text-secondary d-none d-md-inline">
                            Dashboard
                        </span>

                        <button
                            className="btn btn-outline-light btn-sm px-3"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </div>

                </div>
            </nav>

            {/* Main Dashboard */}
            <main className="container py-5">

                {/* Welcome section */}
                <div className="mb-5">

                    <span className="hero-badge mb-3">
                        <span className="status-dot"></span>
                        Your account overview
                    </span>

                    <h1 className="text-white fw-bold mt-3">
                        Welcome to AuthLab!
                    </h1>

                    <p className="text-secondary">
                        Manage your account and explore your security settings.
                    </p>

                </div>

                {/* Overview Cards */}
                <div className="row g-4 mb-5">

                    <div className="col-md-4">
                        <div className="card feature-card h-100">
                            <div className="card-body p-4">

                                <div className="feature-icon mb-3">
                                    👤
                                </div>

                                <h5 className="text-white">
                                    Account
                                </h5>

                                <p className="text-secondary mb-0">
                                    View and manage your account information.
                                </p>

                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card feature-card h-100">
                            <div className="card-body p-4">

                                <div className="feature-icon mb-3">
                                    🛡️
                                </div>

                                <h5 className="text-white">
                                    Security
                                </h5>

                                <p className="text-secondary mb-0">
                                    Learn about the security of your account.
                                </p>

                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card feature-card h-100">
                            <div className="card-body p-4">

                                <div className="feature-icon mb-3">
                                    🔐
                                </div>

                                <h5 className="text-white">
                                    Authentication
                                </h5>

                                <p className="text-secondary mb-0">
                                    Manage your authentication experience.
                                </p>

                            </div>
                        </div>
                    </div>

                </div>

                {/* Account Details */}
                <div className="card feature-card">

                    <div className="card-body p-4">

                        <h4 className="text-white fw-bold mb-4">
                            Account Overview
                        </h4>

                        <div className="row g-3">

                            <div className="col-md-6">
                                <label className="text-secondary small mb-2">
                                    Account status
                                </label>

                                <p className="text-white">
                                    <span className="badge bg-success">
                                        Active
                                    </span>
                                </p>
                            </div>

                            <div className="col-md-6">
                                <label className="text-secondary small mb-2">
                                    Authentication method
                                </label>

                                <p className="text-white">
                                    Session-based authentication
                                </p>
                            </div>

                            <div className="col-md-6">
                                <label className="text-secondary small mb-2">
                                    Email
                                </label>

                                <p className="text-white">
                                    Will be connected to your account
                                </p>
                            </div>

                            <div className="col-md-6">
                                <label className="text-secondary small mb-2">
                                    User
                                </label>

                                <p className="text-white">
                                    Will be loaded from the backend
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </main>

            {/* Footer */}
            <footer className="container py-4 border-top border-secondary">
                <p className="text-secondary small text-center mb-0">
                    © 2027 AuthLab. All rights reserved.
                </p>
            </footer>

        </div>
    );
}

export default Dashboard;
