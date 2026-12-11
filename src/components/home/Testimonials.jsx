import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
    {
        quote: "Akshay transformed our digital presence. The new site is not just beautiful; it's a conversion machine.",
        author: "Sarah Jenkins",
        role: "CEO, Neon Fintech"
    },
    {
        quote: "His attention to detail is unmatched. He delivered beyond our expectations.",
        author: "David Chen",
        role: "Founder, Aura Arch"
    }
];

const Testimonials = () => {
    return (
        <section className="py-32 bg-brand-secondary border-b border-black/10">
            <div className="container mx-auto px-6">
                <h2 className="text-left text-sm font-mono text-brand-primary uppercase tracking-widest mb-20 border-b border-brand-primary/20 pb-4 inline-block">The Proof</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="bg-black/5 p-12 rounded-none border border-black/5 hover:border-brand-primary/50 transition-colors"
                        >
                            <div className="flex gap-1 text-brand-primary mb-8">
                                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={20} fill="currentColor" />)}
                            </div>
                            <p className="text-2xl md:text-3xl font-light leading-relaxed mb-8">"{t.quote}"</p>
                            <div>
                                <div className="font-bold font-heading uppercase text-lg">{t.author}</div>
                                <div className="text-brand-secondary/60">{t.role}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
