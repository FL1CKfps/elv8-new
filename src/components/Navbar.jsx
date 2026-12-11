import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Work', path: '/work' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <>
            <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-4 bg-brand-secondary/80 backdrop-blur-md' : 'py-8 bg-transparent'}`}>
                <div className="container mx-auto px-6 flex justify-between items-center">
                    <Link to="/" className="relative z-50 group">
                        <span className="text-2xl font-bold font-heading tracking-tighter text-brand-dark group-hover:opacity-70 transition-opacity">
                            ELV8<span className="text-brand-primary">.</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-12">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="relative group overflow-hidden"
                            >
                                <span className={`block text-sm font-medium uppercase tracking-widest transition-transform duration-300 group-hover:-translate-y-full ${location.pathname === link.path ? 'text-brand-primary' : 'text-brand-dark'}`}>
                                    {link.name}
                                </span>
                                <span className={`absolute top-0 left-0 block text-sm font-medium uppercase tracking-widest transition-transform duration-300 translate-y-full group-hover:translate-y-0 ${location.pathname === link.path ? 'text-brand-primary' : 'text-brand-dark'}`}>
                                    {link.name}
                                </span>
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden relative z-50 text-brand-dark hover:text-brand-primary transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <div className="relative w-8 h-8 flex flex-col justify-center items-end gap-1.5 group overflow-hidden">
                            <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
                            <span className={`w-2/3 h-0.5 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
                            <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                        </div>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="fixed inset-0 bg-black/50 z-40 md:hidden"
                        onClick={() => setIsOpen(false)}
                    >
                        <motion.div
                            initial={{ y: '-100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '-100%' }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute top-0 left-0 w-full bg-brand-secondary rounded-b-[2rem] overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="pt-32 pb-12 px-6 flex flex-col gap-6">
                                {navLinks.map((link, index) => (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        className="text-5xl font-bold font-heading uppercase text-brand-dark hover:text-brand-primary transition-colors tracking-tighter"
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
