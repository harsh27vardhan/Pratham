import React, { useState } from 'react';
import { Briefcase, Heart, BookOpen, UserPlus, TrendingUp, Handshake, ShieldCheck } from 'lucide-react';
import './Careers.css';

const Careers = () => {
    const [partnerForm, setPartnerForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: '',
        inquiryType: '',
        message: ''
    });

    const handlePartnerSubmit = (e) => {
        e.preventDefault();
        alert('Application submitted! We will contact you shortly.');
    };

    const handleInputChange = (e) => {
        setPartnerForm({ ...partnerForm, [e.target.name]: e.target.value });
    };

    return (
        <div className="careers-page">
            <section className="careers-header">
                <div className="container">
                    <h1 className="section-title">Grow With PRATHAM ENTERPRISES</h1>
                    <p className="careers-subtitle">
                        Explore exciting career opportunities and strategic partnerships with a leader in distribution services.
                        Join us and drive your success.
                    </p>
                </div>
            </section>

            {/* Careers Section */}
            <section className="section bg-white">
                <div className="container">
                    <div className="section-intro">
                        <h2>Join Our Team</h2>
                        <p>
                            At PRATHAM ENTERPRISES, we believe our success is driven by our people.
                            Discover a culture of innovation, collaboration, and continuous growth. Find your next role that aligns with your passion.
                        </p>
                    </div>

                    <div className="grid grid-3 jobs-grid">
                        {[
                            { title: 'Logistics Coordinator', type: 'Full-time', location: 'Austin, TX', desc: 'Oversee and optimize daily logistics operations, ensuring timely deliveries and efficient supply chain flow.' },
                            { title: 'Warehouse Supervisor', type: 'Full-time', location: 'Houston, TX', desc: 'Manage warehouse staff, inventory accuracy, and safety protocols to maintain high operational standards.' },
                            { title: 'Account Manager', type: 'Full-time', location: 'Remote / Hybrid', desc: 'Build and maintain relationships with key distributor partners, driving sales growth and client satisfaction.' }
                        ].map((job, idx) => (
                            <div key={idx} className="job-card">
                                <h3>{job.title}</h3>
                                <div className="job-meta">
                                    <span>{job.location}</span> • <span>{job.type}</span>
                                </div>
                                <p>{job.desc}</p>
                                <button className="btn btn-outline btn-sm">View Details</button>
                            </div>
                        ))}
                    </div>

                    <div className="benefits-section">
                        <h3>Employee Benefits</h3>
                        <div className="grid grid-3 benefits-grid">
                            <div className="benefit-item">
                                <TrendingUp className="benefit-icon" />
                                <span>Competitive Salary & Bonus</span>
                            </div>
                            <div className="benefit-item">
                                <Heart className="benefit-icon" />
                                <span>Comprehensive Health & Wellness</span>
                            </div>
                            <div className="benefit-item">
                                <BookOpen className="benefit-icon" />
                                <span>Professional Development</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Partners Section */}
            <section className="section partner-hero-section">
                <div className="container grid grid-2">
                    <div className="partner-text">
                        <h2>Partner With Us</h2>
                        <p>
                            Forge a powerful alliance with PRATHAM ENTERPRISES and unlock new opportunities for growth.
                            We are committed to building strong, mutually beneficial relationships with our partners.
                        </p>
                        <ul className="partner-benefits-list">
                            <li><ShieldCheck size={18} /> Trusted Market Experience & Reputation</li>
                            <li><Briefcase size={18} /> Access to High-Quality Product Portfolio</li>
                            <li><Handshake size={18} /> Dedicated Partner Support and Programs</li>
                            <li><TrendingUp size={18} /> Collaborative Growth Strategies</li>
                        </ul>
                    </div>
                    <div className="partner-img-wrapper">
                        <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Partnership Handshake" />
                    </div>
                </div>
            </section>

            {/* Partnership Process */}
            <section className="section bg-subtle text-center">
                <div className="container">
                    <h2 className="section-title">Our Partnership Process</h2>
                    <p className="process-desc">
                        Becoming a partner is easy. It starts with a simple inquiry, followed by a discussion of mutual goals,
                        agreement, and onboarding. We ensure transparency at every step.
                    </p>
                </div>
            </section>

            {/* Partner Form */}
            <section className="section bg-white">
                <div className="container form-container-slim">
                    <h2>Connect With Us</h2>
                    <p className="form-subtitle">Whether you are looking for a career or a partnership, fill out the form below and we will help you apply.</p>

                    <form onSubmit={handlePartnerSubmit} className="partner-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>First Name</label>
                                <input type="text" name="firstName" value={partnerForm.firstName} onChange={handleInputChange} required />
                            </div>
                            <div className="form-group">
                                <label>Last Name</label>
                                <input type="text" name="lastName" value={partnerForm.lastName} onChange={handleInputChange} required />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Email Address</label>
                                <input type="email" name="email" value={partnerForm.email} onChange={handleInputChange} required />
                            </div>
                            <div className="form-group">
                                <label>Inquiry Type</label>
                                <select name="inquiryType" value={partnerForm.inquiryType} onChange={handleInputChange}>
                                    <option value="">Select an option...</option>
                                    <option value="Career">Career Opportunity</option>
                                    <option value="Partnership">Become a Partner</option>
                                    <option value="General">General Inquiry</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Message / Cover Letter</label>
                            <textarea name="message" rows="4" value={partnerForm.message} onChange={handleInputChange}></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary w-full">Submit Application</button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default Careers;
