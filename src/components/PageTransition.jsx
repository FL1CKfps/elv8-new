import React from 'react';
import { motion } from 'framer-motion';

const PageTransition = ({ children }) => {
    return (
        <>
            <div className="fixed inset-0 z-[100] pointer-events-none flex flex-col">
                <motion.div
                    className="relative w-full bg-brand-dark"
                    initial={{ height: "0vh" }}
                    animate={{ height: "0vh" }}
                    exit={{ height: "100vh" }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                >
                    <motion.div
                        className="absolute bottom-0 left-0 w-full h-[100px] bg-brand-dark"
                        initial={{ height: 0 }}
                        exit={{ height: 100 }}
                        style={{ borderRadius: '50% 50% 0 0 / 100% 100% 0 0', transform: 'scaleY(-1)' }}
                    />
                </motion.div>

                <motion.div
                    className="relative w-full bg-brand-dark mt-auto"
                    initial={{ height: "100vh" }}
                    animate={{ height: "0vh" }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                >
                    <motion.div
                        className="absolute top-0 left-0 w-full h-[100px] bg-brand-dark"
                        initial={{ height: 100 }}
                        animate={{ height: 0 }}
                        style={{ borderRadius: '50% 50% 0 0 / 100% 100% 0 0' }}
                    />
                    <motion.div
                        initial={{ opacity: 1 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-brand-secondary text-9xl font-bold font-heading z-50"
                    >
                        ELV8
                    </motion.div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
            >
                {children}
            </motion.div>
        </>
    );
};

export default PageTransition;
