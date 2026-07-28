'use client';

import React from 'react';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import data from '@/../public/data.json';

const { nav } = data;

export const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);

    if (element) {
        const offset = 50;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
};

const containerVariants: Variants = {
    initial: {
        transition: {
            staggerChildren: 0.025,
            staggerDirection: 1,
        },
    },
    hover: {
        transition: {
            staggerChildren: 0.025,
            staggerDirection: -1,
        },
    },
};

const letterPrimaryVariants: Variants = {
    initial: { y: 0, opacity: 1, rotateX: 0 },
    hover: {
        y: '-120%',
        opacity: 0,
        rotateX: -45,
        transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
    },
};

const letterSecondaryVariants: Variants = {
    initial: { y: '120%', opacity: 0, rotateX: 45 },
    hover: {
        y: '0%',
        opacity: 1,
        rotateX: 0,
        transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
    },
};

function NavLink({ href, label }: { href: string; label: string }) {
    const letters = label.split('');

    return (
        <a
            href={href}
            onClick={(e) => handleScroll(e, href)}
            className="relative inline-block overflow-hidden h-6 text-neutral-300 hover:text-white transition-colors duration-200 px-2 group cursor-pointer [perspective:1000px]"
        >
            <motion.div
                initial="initial"
                whileHover="hover"
                variants={containerVariants}
                className="relative flex items-center justify-center leading-6"
            >
                <span className="flex items-center">
                    {letters.map((char, i) => (
                        <motion.span
                            key={i}
                            variants={letterPrimaryVariants}
                            className="inline-block transform-gpu whitespace-pre"
                        >
                            {char}
                        </motion.span>
                    ))}
                </span>

                <span className="absolute inset-0 flex items-center text-white font-semibold">
                    {letters.map((char, i) => (
                        <motion.span
                            key={i}
                            variants={letterSecondaryVariants}
                            className="inline-block transform-gpu whitespace-pre"
                        >
                            {char}
                        </motion.span>
                    ))}
                </span>
            </motion.div>
        </a>
    );
}

function Navbar() {
    const { scrollY } = useScroll();

    const backgroundColor = useTransform(
        scrollY,
        [0, 50],
        ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.5)']
    );

    const backdropBlur = useTransform(
        scrollY,
        [0, 50],
        ['blur(0px)', 'blur(16px)']
    );

    const borderOpacity = useTransform(
        scrollY,
        [0, 50],
        ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.1)']
    );

    return (
        <motion.header
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed sm:top-5 top-2 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl flex justify-center px-4"
        >
            <motion.nav
                style={{
                    backgroundColor,
                    backdropFilter: backdropBlur,
                    borderColor: borderOpacity,
                }}
                className="flex w-full items-center justify-center rounded-full px-12 sm:py-3.5 py-2 text-white text-xs md:text-sm transition-all"
            >
                <ul className="flex items-center sm:gap-6 gap-2 justify-center">
                    {nav.links.map((item) => (
                        <li key={item.label}>
                            <NavLink href={item.href} label={item.label} />
                        </li>
                    ))}
                </ul>
            </motion.nav>
        </motion.header>
    );
}

export default React.memo(Navbar);