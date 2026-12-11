import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
    {
        name: "Launch",
        price: "$2,900",
        desc: "Perfect for startups and small businesses ready to make a mark.",
        features: [
            "Custom Design (3 Pages)",
            "Mobile Responsive",
            "Basic SEO Setup",
            "Contact Form Integration",
            "1 Month Support"
        ]
    },
    {
        name: "Growth",
        price: "$5,900",
        desc: "For scaling businesses that need a powerful digital engine.",
        popular: true,
        features: [
            "Custom Design (Up to 8 Pages)",
            "Advanced Animations",
            "CMS Integration",
            "Advanced SEO & Analytics",
            "Performance Optimization",
            "3 Months Support"
        ]
    },
    {
        name: "Enterprise",
        price: "Custom",
        desc: "Tailored solutions for complex requirements and large-scale operations.",
        features: [
            "Full Custom Application",
            "Complex Integrations",
            "User Authentication",
            "Database Design",
            "Priority Support",
            "SLA Guarantee"
        ]
    }
];

const Pricing = () => {
    return (
        <PageTransition>
            <div className="pt-32 min-h-screen">
                <section className="container mx-auto px-6 mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-3xl mx-auto mb-20"
                    >
                        <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6">
                            Simple, transparent <span className="text-brand-primary">pricing.</span>
                        </h1>
                        <p className="text-xl text-gray-400">
                            No hidden fees. No surprises. Just high-quality work delivered on time.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {plans.map((plan, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 + 0.3 }}
                                className={`relative p-8 rounded-2xl border ${plan.popular ? 'border-brand-primary bg-brand-primary/5' : 'border-white/10 bg-white/5'} flex flex-col`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-primary text-white text-sm font-bold uppercase tracking-wider rounded-full">
                                        Most Popular
                                    </div>
                                )}

                                <div className="mb-8">
                                    <h3 className="text-2xl font-bold font-heading mb-2">{plan.name}</h3>
                                    <div className="text-4xl font-bold text-white mb-4">{plan.price}</div>
                                    <p className="text-gray-400 text-sm leading-relaxed">{plan.desc}</p>
                                </div>

                                <div className="flex-grow space-y-4 mb-8">
                                    {plan.features.map((feature, i) => (
                                        <div key={i} className="flex items-start gap-3">
                                            <Check size={18} className="text-brand-primary mt-1 flex-shrink-0" />
                                            <span className="text-gray-300 text-sm">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    to="/contact"
                                    className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${plan.popular
                                            ? 'bg-brand-primary text-white hover:bg-brand-primary/90 shadow-lg shadow-brand-primary/20'
                                            : 'bg-white text-black hover:bg-gray-200'
                                        }`}
                                >
                                    Get Started <ArrowRight size={18} />
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default Pricing;
