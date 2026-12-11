import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const CTA = () => {
    return (
        <section className="py-32 relative z-20 overflow-hidden">
            <div className="absolute inset-0 bg-brand-primary/10 blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl"
                >
                    <h2 className="text-5xl md:text-8xl font-bold font-heading mb-8 tracking-tight leading-[0.9]">
                        Ready to <br /> <span className="text-brand-secondary">Dominate?</span>
                    </h2>
                    <p className="text-xl text-brand-dark/70 mb-12 max-w-xl leading-relaxed">
                        Stop playing small. Let's build something legendary.
                    </p>

                    <div className="flex flex-col sm:flex-row items-start gap-6">
                        <Link
                            to="/contact"
                            className="px-10 py-5 bg-brand-primary hover:bg-brand-primary/90 text-white text-lg font-bold rounded-full transition-all transform hover:scale-105 flex items-center gap-2 group shadow-xl shadow-brand-primary/20"
                        >
                            Let's Cook
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            to="/contact"
                            className="px-10 py-5 bg-transparent border border-black/20 hover:bg-black/5 text-brand-dark text-lg font-medium rounded-full transition-all"
                        >
                            WhatsApp Us
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
