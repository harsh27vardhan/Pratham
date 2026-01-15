import React, { useState } from 'react';
import { Search, Filter, Box, Truck, Handshake, ChevronRight } from 'lucide-react';
import './Products.css';

const Products = () => {
    const [activeCategory, setActiveCategory] = useState('All Products');

    const categories = ['All Products', 'Chemicals', 'Electronics', 'Healthcare', 'Food & Beverage', 'Building Supplies', 'Automotive'];

    const products = [
        { title: 'Industrial Chemicals', cat: 'Chemicals', img: 'https://images.unsplash.com/photo-1605371924599-2d0365da1ae0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', desc: 'High-quality raw materials for manufacturing, construction, and agriculture sectors.' },
        { title: 'Electronic Components', cat: 'Electronics', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', desc: 'Essential components for electronics manufacturing including semiconductors and resistors.' },
        { title: 'Medical Supplies', cat: 'Healthcare', img: 'https://images.unsplash.com/photo-1584036561566-b93744363245?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', desc: 'Critical medical equipment and consumables for hospitals, clinics, and providers.' },
        { title: 'Packaged Foods', cat: 'Food & Beverage', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', desc: 'Diverse range of consumer packaged goods, from daily essentials to gourmet selections.' },
        { title: 'Construction Materials', cat: 'Building Supplies', img: 'https://images.unsplash.com/photo-1518709911915-712d59df4e61?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', desc: 'Robust and durable materials for all phases of manufacturing and construction.' },
        { title: 'Automotive Parts', cat: 'Automotive', img: 'https://images.unsplash.com/photo-1486262715619-01b8c2297615?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', desc: 'Replacement parts and accessories for various vehicle types, ensuring optimal performance.' },
        { title: 'Textile Raw Materials', cat: 'Textile', img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', desc: 'Premium fabrics and threads for the garment and upholstery industries.' },
        { title: 'Agricultural Products', cat: 'Agriculture', img: 'https://images.unsplash.com/photo-1595855709923-d6484e512415?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', desc: 'Seeds, fertilizers, and harvested produce supporting farmers and food processors.' },
    ];

    const filteredProducts = activeCategory === 'All Products'
        ? products
        : products.filter(p => p.cat === activeCategory);

    return (
        <div className="products-page">
            {/* Header */}
            <section className="products-header">
                <div className="container">
                    <h1 className="section-title">Products & Services for Your Business</h1>
                    <p className="products-subtitle">
                        Discover our diverse portfolio of high-quality products and comprehensive service
                        offerings designed to streamline your operations and drive growth.
                    </p>
                </div>
            </section>

            {/* Product Range Section */}
            <section className="section bg-white">
                <div className="container">
                    <h2 className="section-title">Explore Our Product Range</h2>

                    {/* Filters */}
                    <div className="filter-scroll-container">
                        <div className="filters">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                                    onClick={() => setActiveCategory(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Search Bar - Visual only as per image */}
                    <div className="search-bar-container">
                        <div className="search-bar">
                            <input type="text" placeholder="View All Products" readOnly />
                        </div>
                    </div>

                    {/* Products Grid */}
                    <div className="grid grid-4 products-grid">
                        {filteredProducts.map((prod, idx) => (
                            <div key={idx} className="product-card">
                                <div className="product-img" style={{ backgroundImage: `url(${prod.img})` }}></div>
                                <div className="product-content">
                                    <h3>{prod.title}</h3>
                                    <p>{prod.desc}</p>
                                    <button className="btn-details">View Details</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="section services-summary">
                <div className="container">
                    <h2 className="section-title">Our Comprehensive Services</h2>
                    <div className="grid grid-3">
                        <div className="service-box">
                            <Box size={40} className="service-box-icon" />
                            <h3>Distribution Capabilities</h3>
                            <p>Extensive network and advanced logistics ensure efficient and timely delivery of your products across all regions.</p>
                        </div>
                        <div className="service-box">
                            <Truck size={40} className="service-box-icon" />
                            <h3>Logistics Solutions</h3>
                            <p>Optimized warehousing, inventory management, and transportation services tailored to your specific supply chain needs.</p>
                        </div>
                        <div className="service-box">
                            <Handshake size={40} className="service-box-icon" />
                            <h3>B2B Partnerships</h3>
                            <p>Strategic collaboration opportunities, fostering growth and expanding market reach for businesses of all sizes.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Products;
