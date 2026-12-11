import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { Mail, MessageSquare, Send, MapPin, Phone } from 'lucide-react';

const Contact = () => {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        type: 'Startup',
        budget: '$1k - $5k',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log(formState);
        alert("Thanks for reaching out! We'll get back to you shortly.");
    };

    const handleChange = (e) => {
        setFormState({
            ...formState,
            [e.target.name]: e.target.value
        });
    };

    return (
        <PageTransition>
            <div className="pt-32 min-h-screen">
                <section className="container mx-auto px-6 mb-24">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
                        {/* Left Column: Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="text-[10vw] lg:text-[6vw] font-bold font-heading mb-12 leading-[0.8] tracking-tighter uppercase">
                                Let's Talk <br />
                                <span className="text-brand-primary ml-12 block">Business.</span>
                            </h1>
                            <p className="text-xl text-brand-dark/70 mb-16 leading-relaxed max-w-md ml-2">
                                You've got the vision. We've got the firepower. Let's build something that breaks the internet.
                            </p>

                            <div className="space-y-12 ml-2">
                                <div className="flex items-start gap-6 group">
                                    <div className="p-4 bg-black/5 rounded-full text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-brand-dark mb-1 uppercase font-heading">Email us</h3>
                                        <p className="text-brand-dark/70 group-hover:text-brand-dark transition-colors">hello@elv8.codes</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-6 group">
                                    <div className="p-4 bg-black/5 rounded-full text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                                        <MessageSquare size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-brand-dark mb-1 uppercase font-heading">WhatsApp</h3>
                                        <p className="text-brand-dark/70 group-hover:text-brand-dark transition-colors">+91 98765 43210</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-6 group">
                                    <div className="p-4 bg-black/5 rounded-full text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-brand-dark mb-1 uppercase font-heading">Based in</h3>
                                        <p className="text-brand-dark/70 group-hover:text-brand-dark transition-colors">Bangalore, India (Remote Global)</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column: Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <form onSubmit={handleSubmit} className="space-y-8 pt-12">
                                <div className="group">
                                    <label className="block text-sm font-mono text-brand-primary mb-2 uppercase tracking-widest">01. What's your name?</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formState.name}
                                        onChange={handleChange}
                                        className="w-full bg-transparent border-b border-black/20 py-4 text-2xl text-brand-dark focus:outline-none focus:border-brand-primary transition-colors placeholder-black/30"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div className="group">
                                    <label className="block text-sm font-mono text-brand-primary mb-2 uppercase tracking-widest">02. What's your email?</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formState.email}
                                        onChange={handleChange}
                                        className="w-full bg-transparent border-b border-black/20 py-4 text-2xl text-brand-dark focus:outline-none focus:border-brand-primary transition-colors placeholder-black/30"
                                        placeholder="john@example.com"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                    <div className="group">
                                        <label className="block text-sm font-mono text-brand-primary mb-2 uppercase tracking-widest">03. Project Type</label>
                                        <select
                                            name="type"
                                            value={formState.type}
                                            onChange={handleChange}
                                            className="w-full bg-transparent border-b border-black/20 py-4 text-xl text-brand-dark focus:outline-none focus:border-brand-primary transition-colors appearance-none cursor-pointer"
                                        >
                                            <option className="bg-brand-dark">Startup Launch</option>
                                            <option className="bg-brand-dark">Local Business</option>
                                            <option className="bg-brand-dark">E-commerce</option>
                                            <option className="bg-brand-dark">Custom App</option>
                                            <option className="bg-brand-dark">Other</option>
                                        </select>
                                    </div>

                                    <div className="group">
                                        <label className="block text-sm font-mono text-brand-primary mb-2 uppercase tracking-widest">04. Budget Range</label>
                                        <select
                                            name="budget"
                                            value={formState.budget}
                                            onChange={handleChange}
                                            className="w-full bg-transparent border-b border-black/20 py-4 text-xl text-brand-dark focus:outline-none focus:border-brand-primary transition-colors appearance-none cursor-pointer"
                                        >
                                            <option className="bg-brand-dark">$1k - $5k</option>
                                            <option className="bg-brand-dark">$5k - $10k</option>
                                            <option className="bg-brand-dark">$10k+</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="group">
                                    <label className="block text-sm font-mono text-brand-primary mb-2 uppercase tracking-widest">05. Tell us more</label>
                                    <textarea
                                        name="message"
                                        rows="4"
                                        required
                                        value={formState.message}
                                        onChange={handleChange}
                                        className="w-full bg-transparent border-b border-black/20 py-4 text-xl text-brand-dark focus:outline-none focus:border-brand-primary transition-colors resize-none placeholder-black/30"
                                        placeholder="Project details, timeline, goals..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-6 bg-brand-primary hover:bg-brand-primary/90 text-white font-bold text-xl uppercase tracking-widest rounded-full transition-all transform hover:scale-[1.02] flex items-center justify-center gap-4 shadow-lg shadow-brand-primary/25 mt-8"
                                >
                                    Send Enquiry <Send size={24} />
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default Contact;
