'use client';

import React, { useState, useEffect } from 'react';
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
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // حماية كاملة لمنع قراءة window أثناء الـ SSR
    const windowHeight = typeof window !== 'undefined' ? window.innerHeight : 800;

    const navY = useTransform(scrollY, [0, windowHeight * 0.5], [-40, 0]);
    const navOpacity = useTransform(scrollY, [0, windowHeight * 0.5], [0, 1]);

    const backgroundColor = useTransform(
        scrollY,
        [0, windowHeight * 0.5 + 50],
        ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.6)']
    );

    const backdropBlur = useTransform(
        scrollY,
        [0, windowHeight * 0.5 + 50],
        ['blur(0px)', 'blur(16px)']
    );

    const borderOpacity = useTransform(
        scrollY,
        [0, windowHeight * 0.5 + 50],
        ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.1)']
    );

    if (!isMounted) {
        return null; // منع إظهار الناف بار على السيرفر تماماً
    }

    return (
        <motion.header
            style={{ y: navY, opacity: navOpacity }}
            className="fixed left-1/2 -translate-x-1/2 z-50 w-full flex justify-center pointer-events-none"
        >
            <motion.nav
                style={{
                    backgroundColor,
                    backdropFilter: backdropBlur,
                    borderColor: borderOpacity,
                }}
                className="flex w-full items-center justify-center sm:justify-between px-12 sm:py-3.5 py-2 text-white text-xs md:text-sm transition-all pointer-events-auto shadow-sm"
            >
                <div className="sm:flex hidden gap-4 items-center">
                    <span className="font-bold uppercase tracking-wider">Momentum</span>
                </div>
                <ul className="flex items-center sm:gap-4 gap-1 justify-center">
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