import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import CTA from '../components/home/CTA';
import TechStack from '../components/TechStack';
import { Code, Layout, Smartphone, Search, Globe, Database } from 'lucide-react';

const services = [
    {
        icon: <Layout size={32} />,
        name: "Web Design",
        desc: "Stunning, user-centric UI/UX designs that tell your brand's story."
    },
    {
        icon: <Code size={32} />,
        name: "Web Development",
        desc: "Pixel-perfect implementation using modern frameworks like React & Next.js."
    },
    {
        icon: <Smartphone size={32} />,
        name: "Mobile Responsive",
        desc: "Flawless experiences across all devices, from desktop to mobile."
    },
    {
        icon: <Search size={32} />,
        name: "SEO Optimization",
        desc: "Built-in technical SEO to help you rank higher on search engines."
    },
    {
        icon: <Globe size={32} />,
        name: "E-commerce",
        desc: "Scalable online stores that drive sales and manage inventory."
    },
    {
        icon: <Database size={32} />,
        name: "CMS Integration",
        desc: "Easy-to-manage content systems so you're in control of your data."
    }
];

const Services = () => {
    return (
        <PageTransition>
            <div className="pt-32 min-h-screen">
                <section className="container mx-auto px-6 mb-32">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-5xl mx-auto mb-24"
                    >
                        <h1 className="text-[10vw] md:text-[8vw] font-bold font-heading mb-12 leading-[0.8] tracking-tighter uppercase text-left">
                            Our <span className="text-brand-primary ml-12 md:ml-24 block">Stack.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-brand-dark/70 max-w-2xl leading-relaxed ml-2 md:ml-4">
                            We don't just build websites. We build digital assets that print money.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-black/10">
                        {services.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-brand-secondary p-12 hover:bg-black/5 transition-colors group relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                                    <span className="font-mono text-sm text-brand-primary">0{index + 1}</span>
                                </div>
                                <div className="mb-8 text-brand-primary group-hover:scale-110 transition-transform duration-300 origin-left">
                                    {item.icon}
                                </div>
                                <h3 className="text-3xl font-bold text-brand-dark mb-4 font-heading uppercase">{item.name}</h3>
                                <p className="text-brand-dark/70 leading-relaxed text-lg">
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <TechStack />
                <CTA />
            </div>
        </PageTransition>
    );
};

export default Services;
