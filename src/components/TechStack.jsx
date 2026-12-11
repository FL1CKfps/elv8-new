import React from 'react';
import { motion } from 'framer-motion';

const techs = [
    "React", "Next.js", "Node.js", "Tailwind CSS", "Framer Motion", "Supabase", "Vite", "TypeScript"
];

const TechStack = () => {
    return (
        <section className="py-20 bg-brand-secondary border-t border-black/10">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <h2 className="text-xl font-mono text-brand-secondary uppercase tracking-widest">Powered By</h2>

                    <div className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-4">
                        {techs.map((tech, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="text-xl md:text-2xl font-bold font-heading text-black/40 hover:text-brand-primary transition-colors cursor-default"
                            >
                                {tech}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TechStack;
