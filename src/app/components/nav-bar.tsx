'use client';
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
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

function NavLink({ href, label }: { href: string; label: string }) {
    return (
        <a
            href={href}
            onClick={(e) => handleScroll(e, href)}
            className="relative overflow-hidden inline-block h-6 text-neutral-300 hover:text-white transition-colors duration-200 group px-2"
        >
            <motion.div
                initial="initial"
                whileHover="hover"
                className="flex flex-col"
            >
                {renderPrimaryText(label)}
                {renderSecondaryText(label)}
            </motion.div>
        </a>
    );
}

function renderPrimaryText(label: string) {
    return (
        <motion.span
            variants={{
                initial: { y: 0, skewY: 0 },
                hover: { y: "-100%", skewY: -6 }
            }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="leading-6 block transform-gpu"
        >
            {label}
        </motion.span>
    );
}

function renderSecondaryText(label: string) {
    return (
        <motion.span
            variants={{
                initial: { y: 0, skewY: 6 },
                hover: { y: "-100%", skewY: 0 }
            }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="leading-6 block text-white font-medium transform-gpu"
        >
            {label}
        </motion.span>
    );
}

function Navbar() {
    const { scrollY } = useScroll();

    // التحكم في الشفافية والـ Blur مع الـ Scroll
    const backgroundColor = useTransform(
        scrollY,
        [0, 50],
        ["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0.5)"]
    );

    const backdropBlur = useTransform(
        scrollY,
        [0, 50],
        ["blur(0px)", "blur(16px)"]
    );

    const borderOpacity = useTransform(
        scrollY,
        [0, 50],
        ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.1)"]
    );

    return (
        <motion.header
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl flex justify-center px-4"
        >
            <motion.nav
                style={{
                    backgroundColor,
                    backdropFilter: backdropBlur,
                    borderColor: borderOpacity,
                }}
                className="flex w-full items-center justify-center rounded-full px-12 py-3.5 text-white text-xs md:text-sm transition-all"
            >
                <ul className="flex items-center gap-6 justify-center">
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