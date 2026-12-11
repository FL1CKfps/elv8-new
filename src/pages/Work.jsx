import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { ArrowUpRight } from 'lucide-react';
import { textReveal, fadeInUp, containerStagger } from '../utils/anim';

const projects = [
    {
        id: 1,
        title: 'Startup Launch',
        category: 'Web Design & Development',
        year: '2024',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2000'
    },
    {
        id: 2,
        title: 'E-Commerce Platform',
        category: 'Full Stack Development',
        year: '2024',
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=2000'
    },
    {
        id: 3,
        title: 'Brand Identity',
        category: 'Branding & Design',
        year: '2023',
        image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&q=80&w=2000'
    },
    {
        id: 4,
        title: 'SaaS Dashboard',
        category: 'UI/UX Design',
        year: '2023',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000'
    }
];

const Work = () => {
    return (
        <PageTransition>
            <div className="pt-32 pb-20 bg-[#DDD5C7] min-h-screen">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial="initial"
                        animate="animate"
                        variants={containerStagger}
                        className="mb-24 md:mb-40"
                    >
                        <div className="overflow-hidden">
                            <motion.h1
                                variants={textReveal}
                                className="text-[15vw] font-bold font-heading uppercase leading-[0.8] tracking-tighter text-brand-dark mix-blend-darken"
                            >
                                Selected <br /> <span className="text-brand-primary ml-12 md:ml-32 block">Works</span>
                            </motion.h1>
                        </div>
                    </motion.div>

                    <div className="flex flex-col gap-32 md:gap-48">
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 100 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-10%" }}
                                transition={{ duration: 0.8, ease: [0.6, 0.01, -0.05, 0.9] }}
                                className="group cursor-pointer"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                                    <div className="md:col-span-5 order-2 md:order-1">
                                        <div className="sticky top-32">
                                            <span className="text-sm font-mono uppercase tracking-widest text-brand-dark/50 mb-4 block">0{index + 1} / {project.year}</span>
                                            <div className="overflow-hidden">
                                                <motion.h2
                                                    initial={{ y: "100%" }}
                                                    whileInView={{ y: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 0.6, delay: 0.2 }}
                                                    className="text-5xl md:text-7xl font-bold font-heading uppercase mb-6 group-hover:text-brand-primary transition-colors leading-none"
                                                >
                                                    {project.title}
                                                </motion.h2>
                                            </div>
                                            <p className="text-xl text-brand-dark/70 font-medium mb-8">{project.category}</p>
                                            <div className="flex gap-4">
                                                <span className="px-4 py-2 border border-brand-dark/10 rounded-full text-sm uppercase tracking-wider">Design</span>
                                                <span className="px-4 py-2 border border-brand-dark/10 rounded-full text-sm uppercase tracking-wider">Development</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="md:col-span-7 order-1 md:order-2">
                                        <div className="relative overflow-hidden rounded-lg aspect-[4/3] md:aspect-[3/2]">
                                            <div className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/10 transition-colors duration-500 z-10"></div>
                                            <motion.img
                                                whileHover={{ scale: 1.05 }}
                                                transition={{ duration: 0.7, ease: "easeOut" }}
                                                src={project.image}
                                                alt={project.title}
                                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default Work;
