import React from 'react';
import { Target, Eye, Users, Award, TrendingUp, Shield } from 'lucide-react';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container">
                    <h1 className="about-title">About PRATHAM ENTERPRISES</h1>
                    <p className="about-subtitle">
                        Leading the way in efficient and reliable distribution, we are committed to building
                        lasting partnerships and driving success for businesses nationwide.
                    </p>
                </div>
            </section>

            {/* Vision Section */}
            <section className="section vision-section">
                <div className="container grid grid-2">
                    <div className="vision-content">
                        <h2>Our Vision for Distribution Excellence</h2>
                        <p>
                            We envision a world where logistics and distribution are seamless,
                            empowering businesses to reach their full potential. Through innovative
                            supply chain solutions and dedicated service, we aim to be the
                            backbone of commerce in our region.
                        </p>
                        <p>
                            Our state-of-the-art warehouses and logistics network are designed to
                            handle the complexities of modern commerce, ensuring that products
                            move swiftly and safely from manufacturers to end-users.
                        </p>
                    </div>
                    <div className="vision-image">
                        <img src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Warehouse Vision" />
                    </div>
                </div>
            </section>

            {/* Mission & Values */}
            <section className="section values-section bg-subtle">
                <div className="container">
                    <h2 className="section-title">Our Mission and Core Values</h2>
                    <div className="grid grid-3">
                        {[
                            { icon: Target, title: 'Quality Excellence', desc: 'We deliver nothing but the best, ensuring high standards in every step.' },
                            { icon: Shield, title: 'Integrity', desc: 'Honesty and transparency are the pillars of our business relationships.' },
                            { icon: TrendingUp, title: 'Growth', desc: 'We foster growth for our partners through strategic market insights.' },
                            { icon: Users, title: 'Customer Focus', desc: 'Your success is our priority. We are dedicated to serving your needs.' },
                            { icon: Award, title: 'Innovation', desc: 'Embracing technology to solve complex logistical challenges.' },
                            { icon: Eye, title: 'Sustainability', desc: 'Committed to responsible practices that protect our planet.' }
                        ].map((val, idx) => (
                            <div key={idx} className="value-card">
                                <val.icon className="value-icon" size={32} />
                                <h3>{val.title}</h3>
                                <p>{val.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Journey Timeline */}
            <section className="section timeline-section">
                <div className="container">
                    <h2 className="section-title">Our Journey Through the Years</h2>
                    <div className="timeline">
                        {[
                            { year: '1998', title: 'Foundation', desc: 'Pratham Enterprises was established with a small team and a big vision.' },
                            { year: '2005', title: 'Regional Expansion', desc: 'Expanded operations to neighboring states, setting up 3 new hubs.' },
                            { year: '2012', title: 'Tech Integration', desc: 'Implemented advanced ERP and tracking systems for real-time logistics.' },
                            { year: '2018', title: 'National Recognition', desc: 'Awarded "Best Distributor of the Year" for outstanding service excellence.' },
                            { year: '2023', title: 'Global Partners', desc: 'Started partnerships with international brands to bring global products locally.' }
                        ].map((item, idx) => (
                            <div key={idx} className="timeline-item">
                                <div className="timeline-dot"></div>
                                <div className="timeline-content">
                                    <span className="timeline-year">{item.year}</span>
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership Team */}
            <section className="section team-section bg-subtle">
                <div className="container">
                    <h2 className="section-title">Meet Our Dynamic Leadership Team</h2>
                    <div className="grid grid-3">
                        {[
                            { name: 'Rajesh Kumar', role: 'CEO & Founder', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
                            { name: 'Priya Sharma', role: 'Operations Director', img: 'https://images.unsplash.com/photo-1573496359-136d9420fec4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
                            { name: 'Arun Patel', role: 'Head of Logistics', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' }
                        ].map((member, idx) => (
                            <div key={idx} className="team-card">
                                <img src={member.img} alt={member.name} />
                                <h3>{member.name}</h3>
                                <span>{member.role}</span>
                                <p>Driving the company forward with expertise and passion.</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
