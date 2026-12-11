import React from 'react';
import PageTransition from '../components/PageTransition';
import Hero from '../components/home/Hero';
import TrustStrip from '../components/home/TrustStrip';
import ServicesPreview from '../components/home/ServicesPreview';
import WhyElv8 from '../components/home/WhyElv8';
import Testimonials from '../components/home/Testimonials';
import CTA from '../components/home/CTA';

const Home = () => {
    return (
        <PageTransition>
            <div className="min-h-screen">
                <Hero />
                <TrustStrip />
                <ServicesPreview />
                <WhyElv8 />
                <Testimonials />
                <CTA />
            </div>
        </PageTransition>
    );
};

export default Home;
