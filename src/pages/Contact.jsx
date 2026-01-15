import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Headset, MessageSquare } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Message sent! We will get back to you soon.');
        // Logic to send form data would go here
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="contact-page">
            {/* Header */}
            <section className="contact-header">
                <div className="container">
                    <h1 className="section-title">Get in Touch with PRATHAM ENTERPRISES</h1>
                    <p className="contact-subtitle">
                        We're here to answer your questions, provide support, and assist you in becoming a valued partner.
                        Reach out to us through the form below or using our direct contact information.
                    </p>
                </div>
            </section>

            {/* Main Contact Section */}
            <section className="section bg-white">
                <div className="container contact-grid">
                    {/* Contact Form */}
                    <div className="contact-form-wrapper">
                        <h2>Send Us a Message</h2>
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Your Name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label>Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="Inquiry Subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label>Your Message</label>
                                <textarea
                                    name="message"
                                    rows="5"
                                    placeholder="Type your message here..."
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                ></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary w-full">Submit Message</button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="contact-info-wrapper">
                        <h2>Direct Contact</h2>
                        <div className="info-list">
                            <div className="info-item">
                                <Phone className="info-icon" size={20} />
                                <div>
                                    <span>Phone</span>
                                    <p>+1 (555) 987-6543</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <Mail className="info-icon" size={20} />
                                <div>
                                    <span>Email</span>
                                    <p>contact@prathamenterprises.com</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <MapPin className="info-icon" size={20} />
                                <div>
                                    <span>Address</span>
                                    <p>789 Industrial Way, Tech Park, TX 78704</p>
                                </div>
                            </div>
                        </div>

                        <div className="business-hours">
                            <h2>Business Hours</h2>
                            <div className="hours-row">
                                <span>Monday - Friday</span>
                                <span>9:00 AM - 5:00 PM</span>
                            </div>
                            <div className="hours-row">
                                <span>Saturday</span>
                                <span>10:00 AM - 2:00 PM</span>
                            </div>
                            <div className="hours-row">
                                <span>Sunday</span>
                                <span>Closed</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="map-section">
                <div className="container">
                    <h2 className="section-title">Our Location</h2>
                    <div className="map-container">
                        {/* Placeholder for map */}
                        <iframe
                            title="Map"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3445.838179337397!2d-97.74306082365444!3d30.26715297481232!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644b50602268795%3A0x158c943621f9485d!2sAustin%2C%20TX!5e0!3m2!1sen!2sus!4v1709600000000!5m2!1sen!2sus"
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </section>

            {/* Assistance CTA */}
            <section className="section bg-subtle text-center">
                <div className="container">
                    <h2>Need Immediate Assistance?</h2>
                    <p className="mb-4">Our team is ready to help you with any inquiries or support you may need.</p>
                    <div className="flex-center gap-4">
                        <button className="btn btn-primary">
                            <Headset size={18} className="mr-2" /> Call Us Now
                        </button>
                        <button className="btn btn-outline">
                            <MessageSquare size={18} className="mr-2" /> Email Us Directly
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
