export const transition = { duration: 1.4, ease: [0.6, 0.01, -0.05, 0.9] };

export const textReveal = {
    initial: {
        y: "100%",
    },
    animate: {
        y: "0%",
        transition: { duration: 1, ease: [0.6, 0.01, -0.05, 0.9] },
    },
};

export const containerStagger = {
    animate: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.3,
        },
    },
};

export const fadeInUp = {
    initial: {
        y: 60,
        opacity: 0,
    },
    animate: {
        y: 0,
        opacity: 1,
        transition: { duration: 1, ease: [0.6, 0.01, -0.05, 0.9] },
    },
};

export const scaleOnHover = {
    initial: { scale: 1 },
    hover: {
        scale: 1.05,
        transition: { duration: 0.4, ease: "easeOut" }
    },
};

export const imageParallax = (scrollYProgress) => {
    // Helper to be used with useTransform
    // This isn't a variant, but a helper logic pattern
    return {
        y: scrollYProgress // This needs to be mapped in the component
    };
};
