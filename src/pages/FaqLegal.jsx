import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FileText, Download, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import './FaqLegal.css';

const FaqLegal = () => {
    const [openFaq, setOpenFaq] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    const faqs = [
        {
            category: 'General Inquiries',
            items: [
                { q: "What is PRATHAM ENTERPRISES?", a: "PRATHAM ENTERPRISES is a leading distribution partner, connecting manufacturers with retailers and businesses across the nation through efficient logistics and supply chain solutions." },
                { q: "What services does PRATHAM ENTERPRISES offer?", a: "We offer a wide range of services including logistics coordination, warehousing, inventory management, and strategic market expansion support." },
                { q: "How does the distribution process work?", a: "Our process involves receiving goods from manufacturers, storing them in our state-of-the-art warehouses, and dispatching them to retailers based on demand, ensuring timely delivery." },
            ]
        },
        {
            category: 'Services & Products',
            items: [
                { q: "What types of products do you distribute?", a: "We distribute a diverse range of products across categories such as Electronics, Healthcare, Food & Beverage, Automotive Parts, and more." },
                { q: "Do you handle temperature-sensitive products?", a: "Yes, we have specialized cold storage and temperature-controlled logistics for sensitive items like pharmaceuticals and perishables." },
            ]
        },
        {
            category: 'Partnership & Distributor Portal',
            items: [
                { q: "How do I become a registered distributor?", a: "You can apply through our 'Become a Partner' page or contact our sales team directly. Once approved, you will receive credentials for our Distributor Portal." },
                { q: "What resources are available in the Distributor Portal?", a: "The portal provides access to real-time inventory levels, price lists, marketing assets, and order tracking tools." },
            ]
        }
    ];

    return (
        <div className="faq-page">
            <section className="faq-header">
                <div className="container">
                    <h1 className="section-title">Frequently Asked Questions & Legal Information</h1>
                    <p className="faq-subtitle">
                        Find answers to common questions about our services, products, and partnership programs.
                    </p>
                </div>
            </section>

            <section className="section bg-white">
                <div className="container faq-container">
                    {/* FAQ Groups */}
                    {faqs.map((group, groupIdx) => (
                        <div key={groupIdx} className="faq-group">
                            <h2 className="faq-category-title">{group.category}</h2>
                            <div className="faq-list">
                                {group.items.map((item, idx) => {
                                    const itemIndex = `${groupIdx}-${idx}`;
                                    const isOpen = openFaq === itemIndex;

                                    return (
                                        <div key={idx} className={`faq-item ${isOpen ? 'open' : ''}`}>
                                            <button className="faq-question" onClick={() => toggleFaq(itemIndex)}>
                                                <span>{item.q}</span>
                                                {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                            </button>
                                            <div className="faq-answer">
                                                <p>{item.a}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Legal Documents */}
            <section className="section bg-subtle">
                <div className="container">
                    <h2 className="section-title">Legal Documents</h2>
                    <div className="grid grid-2 legal-grid">
                        <div className="legal-card">
                            <h3>Privacy Policy</h3>
                            <p>
                                Our Privacy Policy explains how PRATHAM ENTERPRISES collects, uses, and protects your personal data.
                                We are committed to ensuring the privacy and security of your information. This document details your rights
                                regarding your personal data and how we comply with applicable data protection regulations.
                            </p>
                            <Link to="#" className="btn-link">Read Privacy Policy</Link>
                        </div>
                        <div className="legal-card">
                            <h3>Terms of Service</h3>
                            <p>
                                The Terms of Service govern your use of PRATHAM ENTERPRISES' website and services. It describes the conditions
                                under which we provide our services, your responsibilities, and our legal obligations. Please review this
                                to understand your rights as a user or partner.
                            </p>
                            <Link to="#" className="btn-link">Read Full Terms of Service</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Downloadable Resources */}
            <section className="section bg-white">
                <div className="container">
                    <h2 className="section-title">Downloadable Resources</h2>
                    <div className="grid grid-3 downloads-grid">
                        <div className="download-item">
                            <FileText size={24} className="text-primary" />
                            <span>Company Profile (PDF)</span>
                            <button className="btn-icon"><Download size={18} /></button>
                        </div>
                        <div className="download-item">
                            <FileText size={24} className="text-primary" />
                            <span>Compliance & Certifications</span>
                            <button className="btn-icon"><Download size={18} /></button>
                        </div>
                        <div className="download-item">
                            <FileText size={24} className="text-primary" />
                            <span>Service Catalog Overview</span>
                            <button className="btn-icon"><Download size={18} /></button>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section cta-mini-section">
                <div className="container cta-mini-container">
                    <h3>Still Have Questions?</h3>
                    <p>If you couldn't find the answer you were looking for, our team is here to help. Contact us directly and we'll be happy to assist you.</p>
                    <Link to="/contact" className="btn btn-primary">Contact Us</Link>
                </div>
            </section>
        </div>
    );
};

export default FaqLegal;
