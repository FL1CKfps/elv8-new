import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-brand-secondary border-t border-black/10 pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start mb-20">
                    <div className="max-w-xl">
                        <h2 className="text-6xl md:text-8xl font-bold font-heading uppercase tracking-tighter mb-8 leading-[0.9]">
                            Let's <br /> <span className="text-brand-primary">Ship It</span>
                        </h2>
                        <p className="text-xl text-brand-dark/70">
                            Got a vision? We're ready to turn it into reality. Accepting new projects for 2025.
                        </p>
                    </div>

                    <div className="mt-12 md:mt-0 flex flex-col gap-4">
                        <Link to="/contact" className="px-8 py-4 bg-brand-dark text-brand-secondary font-bold rounded-full text-center hover:bg-brand-primary hover:text-white transition-colors text-lg">
                            Start a Project
                        </Link>
                        <a href="mailto:hello@elv8.codes" className="px-8 py-4 border border-black/20 rounded-full text-center hover:bg-black/5 transition-colors text-lg text-brand-dark">
                            hello@elv8.codes
                        </a>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-black/10">
                    <p className="text-brand-dark/60 text-sm mb-4 md:mb-0">
                        © {new Date().getFullYear()} Elv8 Studio. All rights reserved.
                    </p>

                    <div className="flex gap-6">
                        <a href="#" className="text-brand-dark/60 hover:text-brand-primary transition-colors"><Instagram size={20} /></a>
                        <a href="#" className="text-brand-dark/60 hover:text-brand-primary transition-colors"><Twitter size={20} /></a>
                        <a href="#" className="text-brand-dark/60 hover:text-brand-primary transition-colors"><Linkedin size={20} /></a>
                        <a href="#" className="text-brand-dark/60 hover:text-brand-primary transition-colors"><Mail size={20} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
