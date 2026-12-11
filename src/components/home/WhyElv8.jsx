import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const features = [
    {
        title: "UI That Hits",
        desc: "I don't do boring. I design interfaces that keep users glued to the screen and driving revenue."
    },
    {
        title: "Blazing Fast",
        desc: "If it loads slow, they go. I optimize for speed so Google loves you and your users stay happy."
    },
    {
        title: "Modern Stack",
        desc: "React, Next.js, Tailwind. I build with the tech that powers the future, not the past."
    }
];

const WhyElv8 = () => {
    return (
        <section className="py-32 bg-brand-secondary">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div className="relative">
                        <div className="sticky top-32">
                            <h2 className="text-5xl md:text-7xl font-bold font-heading mb-8 leading-tight">
                                Why <span className="text-brand-primary">Me?</span>
                            </h2>
                            <p className="text-xl text-brand-dark/70 max-w-md">
                                Because your brand needs to look as good as it performs. No fluff, just results.
                            </p>

                            <div className="mt-12 p-6 bg-black/5 border border-black/10 rounded-xl inline-flex items-center gap-4">
                                <div className="h-12 w-12 bg-brand-primary rounded-full flex items-center justify-center">
                                    <Check className="text-brand-primary" size={24} />
                                </div>
                                <div>
                                    <div className="font-bold text-brand-dark">Elv8 Philosophy</div>
                                    <div className="text-sm text-brand-dark/70">Web Development Studio</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-12">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="group"
                            >
                                <h3 className="text-3xl font-bold text-brand-dark mb-4 group-hover:text-brand-primary transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-lg text-brand-dark/70 leading-relaxed border-l-2 border-black/10 pl-6 group-hover:border-brand-primary transition-colors">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyElv8;
