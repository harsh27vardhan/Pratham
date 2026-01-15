import React from 'react';
import { Package, Facebook, Twitter, Linkedin, Instagram, Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand Column */}
                    <div className="footer-col brand-col">
                        <div className="footer-logo">
                            <Package size={24} />
                            <span>PRATHAM ENTERPRISES</span>
                        </div>
                        <p className="footer-desc">
                            Your trusted partner in efficient and reliable distribution services.
                        </p>
                    </div>

                    {/* Company Links */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Company</h4>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About</Link></li>
                            <li><Link to="/products">Products & Services</Link></li>
                            <li><Link to="/careers">Careers & Partners</Link></li>
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Support</h4>
                        <ul className="footer-links">
                            <li><Link to="/faq-legal">FAQ & Legal</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                            <li><Link to="/distributor-portal">Distributor Portal</Link></li>
                        </ul>
                    </div>
                    {/* Contact Info */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Contact Us</h4>
                        <ul className="contact-list">
                            <li>
                                <Phone size={16} />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li>
                                <Mail size={16} />
                                <span>info@prathamenterprises.com</span>
                            </li>
                            <li>
                                <MapPin size={16} />
                                <span>123 Distribution Dr, Business City, BC 12345</span>
                            </li>
                        </ul>
                        <div className="social-links">
                            <a href="#" className="social-link"><Facebook size={18} /></a>
                            <a href="#" className="social-link"><Twitter size={18} /></a>
                            <a href="#" className="social-link"><Linkedin size={18} /></a>
                            <a href="#" className="social-link"><Instagram size={18} /></a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} PRATHAM ENTERPRISES. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
