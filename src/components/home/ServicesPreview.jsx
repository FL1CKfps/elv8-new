import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 1,
    title: 'Web Design',
    description: 'I design sites that actually convert. No boring templates, just pure heat.',
  },
  {
    id: 2,
    title: 'Development',
    description: 'Clean code. No bloat. Built to scale and load instantly.',
  },
  {
    id: 3,
    title: 'Branding',
    description: 'Visual identity that hits different. Stand out or get lost.',
  },
  {
    id: 4,
    title: 'SEO & Growth',
    description: 'I help you rank higher and print money. Simple as that.',
  },
];

const ServicesPreview = () => {
  return (
    <section className="py-32 bg-brand-secondary relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <h2 className="text-6xl md:text-8xl font-bold font-heading uppercase tracking-tighter">
            My <span className="text-brand-primary">Expertise</span>
          </h2>
          <Link to="/services" className="hidden md:flex items-center gap-2 text-xl font-medium hover:text-brand-primary transition-colors">
            View All Services <ArrowUpRight />
          </Link>
        </div>

        <div className="flex flex-col border-t border-black/10">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col md:flex-row justify-between items-start md:items-center py-12 border-b border-black/10 hover:bg-black/5 transition-colors cursor-pointer px-4"
            >
              <div className="flex items-baseline gap-8">
                <span className="text-sm font-mono text-brand-primary">0{index + 1}</span>
                <h3 className="text-4xl md:text-6xl font-bold font-heading uppercase group-hover:translate-x-4 transition-transform duration-300">
                  {service.title}
                </h3>
              </div>
              <p className="mt-4 md:mt-0 text-brand-dark/70 max-w-md text-lg">
                {service.description}
              </p>
              <ArrowUpRight className="hidden md:block w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity text-brand-primary" />
            </motion.div>
          ))}
        </div>

        <div className="mt-12 md:hidden">
          <Link to="/services" className="flex items-center gap-2 text-xl font-medium hover:text-brand-primary transition-colors">
            View All Services <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
