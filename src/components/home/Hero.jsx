import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#DDD5C7]">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    className="w-full h-full"
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                >
                    <img
                        src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2000"
                        alt="Abstract Background"
                        className="w-full h-full object-cover opacity-20 mix-blend-multiply"
                    />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-b from-[#DDD5C7]/0 via-[#DDD5C7]/50 to-[#DDD5C7]"></div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={{
                        animate: { transition: { staggerChildren: 0.1 } }
                    }}
                    className="max-w-7xl mx-auto text-center md:text-left"
                >
                    <div className="overflow-hidden mb-8">
                        <motion.h1
                            variants={{
                                initial: { y: 100 },
                                animate: { y: 0, transition: { duration: 1, ease: [0.6, 0.01, -0.05, 0.9] } }
                            }}
                            className="text-[13vw] md:text-[11vw] font-bold font-heading leading-[0.8] tracking-tighter uppercase text-brand-dark mix-blend-darken"
                        >
                            Digital <br />
                            <span className="text-brand-primary block md:inline">Alchemist</span>
                        </motion.h1>
                    </div>

                    <div className="flex flex-col md:flex-row items-center md:items-end gap-8 md:gap-12">
                        <motion.p
                            variants={{
                                initial: { opacity: 0, y: 20 },
                                animate: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.5 } }
                            }}
                            className="text-xl md:text-3xl text-brand-dark/80 max-w-2xl leading-tight font-medium text-center md:text-left"
                        >
                            I build digital experiences that <span className="italic font-serif">hit different</span>.
                            Minimalist code. Maximalist impact.
                        </motion.p>

                        <Link to="/contact">
                            <motion.button
                                variants={{
                                    initial: { opacity: 0, scale: 0.8 },
                                    animate: { opacity: 1, scale: 1, transition: { duration: 0.5, delay: 0.8 } }
                                }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="relative px-10 py-5 bg-brand-dark text-[#DDD5C7] rounded-full font-bold text-lg uppercase tracking-widest flex items-center gap-4 group"
                            >
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-primary group-hover:bg-[#DDD5C7] transition-colors"></span>
                                </span>
                                Let's Cook
                            </motion.button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
