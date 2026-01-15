import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, BarChart2, Users, Package, ShieldCheck, Headphones } from 'lucide-react';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container hero-container">
                    <div className="hero-content">
                        <h1 className="hero-title">Streamlining Distribution, Empowering Growth</h1>
                        <p className="hero-subtitle">
                            Your trusted partner for efficient, reliable, and scalable distribution services.
                            We connect products with markets, driving success for businesses nationwide.
                        </p>
                        <div className="hero-actions">
                            <Link to="/contact" className="btn btn-primary">Contact Us</Link>
                            <Link to="/careers" className="btn btn-outline">Become a Partner</Link>
                        </div>
                    </div>
                    <div className="hero-image">
                        <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Warehouse Distribution" />
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="section services-section">
                <div className="container">
                    <h2 className="section-title">Our Core Distribution Services</h2>
                    <div className="grid grid-3">
                        {[
                            { icon: Truck, title: 'Efficient Logistics', desc: 'Seamless transportation and warehousing ensures your products arrive on time, every time.' },
                            { icon: BarChart2, title: 'Market Expansion', desc: 'Unlock new opportunities with our vast network and strategic insights.' },
                            { icon: Users, title: 'Supply Chain Optimization', desc: 'Analyze and streamline your supply chain for maximum efficiency.' },
                            { icon: Package, title: 'Inventory Management', desc: 'Advanced systems to track and manage stock with precision.' },
                            { icon: ShieldCheck, title: 'Quality Assurance', desc: ' rigorous checks to ensure only the best products reach the market.' },
                            { icon: Headphones, title: 'Dedicated Support', desc: '24/7 support to resolve any queries or issues instantly.' },
                        ].map((service, idx) => (
                            <div key={idx} className="service-card">
                                <div className="service-icon">
                                    <service.icon size={32} />
                                </div>
                                <h3>{service.title}</h3>
                                <p>{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="section bg-subtle">
                <div className="container">
                    <h2 className="section-title">Featured Product Categories</h2>
                    <div className="grid grid-4">
                        {['Electronics & Gadgets', 'Health & Wellness', 'Food & Beverages', 'Office Supplies'].map((cat, idx) => (
                            <div key={idx} className="category-card">
                                <div className="category-image-wrapper">
                                    <div className="category-image" style={{ backgroundImage: `url(https://source.unsplash.com/random/400x300?${cat.split(' ')[0]})` }}></div>
                                </div>
                                <div className="category-content">
                                    <h4>{cat}</h4>
                                    <button className="category-btn">View Details</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Partner */}
            <section className="section partner-section">
                <div className="container grid grid-2">
                    <div className="partner-image">
                        <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Business Meeting" />
                    </div>
                    <div className="partner-content">
                        <h2>Why Partner with PRATHAM ENTERPRISES?</h2>
                        <h3>Access a Wider Market</h3>
                        <p>Our established network connects you to retailers and businesses across the region, expanding your reach instantly.</p>

                        <div className="partner-features">
                            <div className="feature-item">Real-time engagement insights</div>
                            <div className="feature-item">Top-tier logistics and carriers</div>
                            <div className="feature-item">Increased visibility and customer base</div>
                        </div>

                        <h3>Dedicated Support & Expertise</h3>
                        <p>Our experienced team provides end-to-end support, from onboarding to daily operations.</p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta-section">
                <div className="container cta-container">
                    <h2>Ready to Transform Your Distribution?</h2>
                    <p>Join our network of successful partners and experience the PRATHAM difference.</p>
                    <Link to="/careers" className="btn btn-primary btn-large">Become a Partner</Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
