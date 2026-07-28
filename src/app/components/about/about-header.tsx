'use client';
import React from 'react';
import { motion, Variants } from 'framer-motion';

export const containerVariants: Variants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: 'easeOut',
        },
    },
};

const buttonVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.6,
            delay: 0.2,
            ease: 'easeOut',
        },
    },
};

function AboutHeader() {
    const handleScrollToContact = () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header className="w-full flex sm:justify-between justify-center">
            <motion.h1
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight"
            >
                How I Can Help Your Business
            </motion.h1>

            <motion.button
                variants={buttonVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleScrollToContact}
                className="sm:flex hidden px-5 py-2.5 shrink-0 bg-white text-black font-semibold text-sm rounded-full hover:bg-neutral-200 transition-colors duration-200 cursor-pointer shadow-lg shadow-white/10"
            >
                Let's Talk !
            </motion.button>
        </header>
    );
}

export default React.memo(AboutHeader);