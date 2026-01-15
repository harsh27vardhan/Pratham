import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Contact from './pages/Contact';
import Careers from './pages/Careers';
import FaqLegal from './pages/FaqLegal';
import DistributorPortal from './pages/DistributorPortal';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/faq-legal" element={<FaqLegal />} />
          <Route path="/distributor-portal" element={<DistributorPortal />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
