import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ScrollToTop from './components/ScrollToTop';
import SmoothScroll from './components/SmoothScroll';

// Placeholder Pages (will be replaced with actual components)
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Work from './pages/Work';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';

function App() {
    const location = useLocation();

    return (
        <div className="bg-brand-secondary min-h-screen text-brand-dark selection:bg-brand-primary selection:text-white overflow-x-hidden">
            <SmoothScroll>
                <CustomCursor />
                <ScrollToTop />
                <Navbar />

                <AnimatePresence mode="wait">
                    <Routes location={location} key={location.pathname}>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/work" element={<Work />} />
                        <Route path="/pricing" element={<Pricing />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </AnimatePresence>

                <Footer />
            </SmoothScroll>
        </div>
    );
}

export default App;
