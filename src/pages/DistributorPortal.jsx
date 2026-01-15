import React, { useState } from 'react';
import { FileText, BookOpen, HelpCircle, UserCheck, ArrowRight, Lock, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import './DistributorPortal.css';

const DistributorPortal = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        alert('Login functionality is currently a demo.');
    };

    return (
        <div className="portal-page">
            <section className="portal-header">
                <div className="container">
                    <h1 className="section-title">Welcome to the Distributor Portal</h1>
                    <p className="portal-subtitle">
                        Securely access your account, manage orders, view exclusive resources,
                        and stay updated with PRATHAM ENTERPRISES. Your success is our priority.
                    </p>
                </div>
            </section>

            <section className="section bg-subtle">
                <div className="container portal-content-wrapper">
                    {/* Login Card */}
                    <div className="login-card">
                        <h2>Distributor Login</h2>
                        <p className="login-desc">Enter your credentials to access your portal.</p>

                        <form onSubmit={handleLogin} className="login-form">
                            <div className="form-group">
                                <label>Email</label>
                                <div className="input-with-icon">
                                    <Mail size={18} className="input-icon" />
                                    <input
                                        type="email"
                                        placeholder="email@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Password</label>
                                <div className="input-with-icon">
                                    <Lock size={18} className="input-icon" />
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary w-full login-btn">Login</button>

                            <div className="form-footer">
                                <a href="#" className="forgot-pass">Forgot Password?</a>
                            </div>

                            <button type="button" className="btn btn-outline w-full register-btn">
                                Register as a New Distributor
                            </button>
                        </form>
                    </div>

                    {/* Resources Section */}
                    <div className="resources-card">
                        <h3>Distributor Resources</h3>
                        <p className="resources-desc">Explore helpful documentation and support channels.</p>

                        <div className="resource-links">
                            <Link to="/products" className="resource-link">
                                <span className="link-content">
                                    <BookOpen size={20} /> Access Product Catalogs & Price Lists
                                </span>
                                <ArrowRight size={16} />
                            </Link>
                            <Link to="/about" className="resource-link">
                                <span className="link-content">
                                    <FileText size={20} /> View Marketing Materials & Brand Guidelines
                                </span>
                                <ArrowRight size={16} />
                            </Link>
                            <Link to="/faq-legal" className="resource-link">
                                <span className="link-content">
                                    <HelpCircle size={20} /> Support & FAQs
                                </span>
                                <ArrowRight size={16} />
                            </Link>
                            <Link to="/contact" className="resource-link">
                                <span className="link-content">
                                    <UserCheck size={20} /> Contact Distributor Support
                                </span>
                                <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DistributorPortal;
