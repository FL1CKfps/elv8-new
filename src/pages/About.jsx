import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { textReveal, fadeInUp, containerStagger, scaleOnHover } from '../utils/anim';

const About = () => {
    return (
        <PageTransition>
            <div className="pt-32 min-h-screen bg-[#DDD5C7]">
                {/* Hero Section */}
                <section className="container mx-auto px-6 mb-20 md:mb-32">
                    <motion.div
                        initial="initial"
                        animate="animate"
                        variants={containerStagger}
                        className="max-w-6xl"
                    >
                        <div className="overflow-hidden mb-8">
                            <motion.h1
                                variants={textReveal}
                                className="text-[11vw] md:text-[9vw] font-bold font-heading leading-[0.8] tracking-tighter uppercase text-brand-dark"
                            >
                                I'm Not An <br />
                                <span className="text-brand-primary ml-8 md:ml-24 block">Agency.</span>
                            </motion.h1>
                        </div>
                        <div className="flex flex-col md:flex-row gap-12 md:gap-24 ml-2 md:ml-4 items-start">
                            <motion.p
                                variants={fadeInUp}
                                className="text-xl md:text-3xl text-brand-dark/80 max-w-2xl leading-tight font-medium"
                            >
                                I'm a solo creative powerhouse. No bloat, no middle-management, just pure <span className="text-brand-primary font-bold">digital heat</span>.
                            </motion.p>
                        </div>
                    </motion.div>
                </section>

                {/* Personal Image / Vibe Section */}
                <section className="w-full mb-32 px-4 md:px-6">
                    <div className="container mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
                            <div className="md:col-span-8 relative group overflow-hidden rounded-2xl">
                                <motion.div
                                    initial={{ scale: 1.2 }}
                                    whileInView={{ scale: 1 }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    viewport={{ once: true }}
                                    className="aspect-[4/3] md:aspect-[16/9] relative"
                                >
                                    <img
                                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=2000"
                                        alt="Portrait"
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                    />
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                                </motion.div>
                            </div>
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                                className="md:col-span-4 flex flex-col justify-end"
                            >
                                <h3 className="text-4xl md:text-6xl font-bold font-heading uppercase leading-none mb-6 text-brand-dark">
                                    Akshay <br /> <span className="text-brand-primary">Yadav</span>
                                </h3>
                                <p className="text-lg text-brand-dark/70 mb-8">
                                    Designer. Developer. Digital Alchemist. I build things that break the internet (in a good way).
                                </p>
                                <div className="flex gap-4">
                                    {['Instagram', 'Twitter', 'LinkedIn'].map((social) => (
                                        <motion.a
                                            key={social}
                                            href="#"
                                            whileHover={{ scale: 1.05, backgroundColor: "#1a1a1a", color: "#DDD5C7" }}
                                            whileTap={{ scale: 0.95 }}
                                            className="px-6 py-3 border border-brand-dark/20 rounded-full transition-colors uppercase text-sm font-bold tracking-wider text-brand-dark"
                                        >
                                            {social}
                                        </motion.a>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Philosophy / "How I Work" */}
                <section className="container mx-auto px-6 mb-32">
                    <div className="border-t border-brand-dark/10 pt-24">
                        <motion.h2
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-[8vw] font-bold font-heading uppercase leading-none mb-24 text-brand-dark text-center md:text-left"
                        >
                            The <span className="text-brand-primary">Method</span>
                        </motion.h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {[
                                { title: "Obsession", desc: "I don't just work on projects; I obsess over them. Every detail matters." },
                                { title: "Velocity", desc: "Speed wins. I ship fast without breaking things. Efficiency is my middle name." },
                                { title: "Impact", desc: "Pretty pixels are cool, but results are better. I design for growth and conversion." }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.2, duration: 0.6 }}
                                    whileHover={{ y: -10 }}
                                    className="bg-white/5 p-8 rounded-2xl border border-brand-dark/5 hover:border-brand-primary/50 transition-colors"
                                >
                                    <h3 className="text-3xl font-bold font-heading uppercase mb-4 text-brand-dark">{item.title}</h3>
                                    <p className="text-lg text-brand-dark/60">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default About;
