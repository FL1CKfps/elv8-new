import React from 'react';
import { motion } from 'framer-motion';

const brands = [
    "React", "Next.js", "Tailwind", "Node.js", "TypeScript", "Framer", "Vercel", "MongoDB"
];

const TrustStrip = () => {
    return (
        <section className="py-12 border-y border-black/10 bg-brand-secondary overflow-hidden">
            <div className="flex relative">
                <motion.div
                    className="flex gap-16 md:gap-32 whitespace-nowrap"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                >
                    {[...brands, ...brands, ...brands].map((brand, index) => (
                        <span key={index} className="text-2xl md:text-4xl font-bold font-heading text-black/20 uppercase tracking-widest select-none">
                            {brand}
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default TrustStrip;
