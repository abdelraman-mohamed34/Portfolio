'use client';
import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useVelocity, useTransform } from 'framer-motion';
import data from '../../../public/data.json';
import { handleScroll } from './nav-bar';

interface FooterItem {
    label: string;
    href: string;
}

interface FooterData {
    email: string;
    socials: FooterItem[];
    navigation: FooterItem[];
}

const footer: FooterData = data.footer;
const BRAND_TEXT = "maharat.tech";

function Footer() {
    const brandRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    // Physics Motion Values
    const rawX = useMotionValue(-1000);
    const rawY = useMotionValue(-1000);

    // Main Liquid Spring (Fast Lead Wave)
    const mouseX = useSpring(rawX, { stiffness: 450, damping: 25 });
    const mouseY = useSpring(rawY, { stiffness: 450, damping: 25 });

    // Secondary Liquid Trail Spring for Liquid Viscosity
    const trailX = useSpring(rawX, { stiffness: 180, damping: 35 });
    const trailY = useSpring(rawY, { stiffness: 180, damping: 35 });

    // Speed Tracking for Liquid Morphing
    const xVelocity = useVelocity(rawX);
    const yVelocity = useVelocity(rawY);

    const speed = useTransform([xVelocity, yVelocity], ([latestX, latestY]: number[]) => {
        return Math.hypot(latestX, latestY);
    });

    // Dynamic Mask Expansion
    const dynamicRadius = useSpring(
        useTransform(speed, [0, 2500], [130, 210]),
        { stiffness: 300, damping: 20 }
    );

    const scaleX = useTransform(xVelocity, [-2000, 0, 2000], [1.4, 1, 1.4]);
    const scaleY = useTransform(yVelocity, [-2000, 0, 2000], [0.7, 1, 0.7]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!brandRef.current) return;
        const rect = brandRef.current.getBoundingClientRect();
        rawX.set(e.clientX - rect.left);
        rawY.set(e.clientY - rect.top);
    };

    return (
        <footer
            id="contact"
            className="w-full bg-black text-white pt-12 sm:pt-16 pb-8 sm:pb-12 px-4 sm:px-8 md:px-16 flex flex-col justify-between border-t border-white/10 relative overflow-hidden select-none"
        >
            {/* Top Links Section */}
            <div className="w-full flex flex-col md:flex-row justify-between items-start gap-8 sm:gap-10 z-10">
                {/* Inquiries */}
                <div>
                    <span className="text-neutral-500 text-[10px] sm:text-xs font-mono uppercase tracking-wider block mb-1.5 sm:mb-2">
                        [Inquiries]
                    </span>
                    <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${footer.email}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white text-sm sm:text-lg font-medium hover:text-orange-400 transition-colors duration-200 inline-block break-all cursor-pointer"
                    >
                        {footer.email}
                    </a>
                </div>

                {/* Navigation & Socials */}
                <div className="flex gap-12 sm:gap-24 text-xs font-medium md:ml-auto w-full md:w-auto justify-between md:justify-start">
                    <div className="flex flex-col gap-2">
                        <span className="text-neutral-500 mb-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider">
                            [Socials]
                        </span>
                        {footer.socials.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-neutral-300 hover:text-white transition-colors duration-200"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                    <div className="flex flex-col gap-2">
                        <span className="text-neutral-500 mb-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider">
                            [Navigation]
                        </span>
                        {footer.navigation.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                onClick={(e) => handleScroll(e, item.href)}
                                className="text-neutral-300 hover:text-white transition-colors duration-200 cursor-pointer"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Ultra-Smooth Feathered Liquid Branding */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                ref={brandRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="relative w-full text-center mt-12 sm:mt-20 cursor-default py-2 sm:py-4 group overflow-hidden"
            >
                {/* Dual-Layered SVG Water Wave Mask */}
                <svg className="w-full h-full absolute inset-0 pointer-events-none z-20">
                    <defs>
                        <mask id="clean-liquid-mask">
                            <rect width="100%" height="100%" fill="black" />

                            {/* Secondary Viscous Trail Circle with Soft Feather Gradient */}
                            <motion.circle
                                cx={trailX}
                                cy={trailY}
                                r={dynamicRadius}
                                fill="url(#trail-feather-gradient)"
                            />

                            {/* Primary Dynamic Fluid Core */}
                            <motion.circle
                                cx={mouseX}
                                cy={mouseY}
                                r={dynamicRadius}
                                fill="url(#fluid-clean-core)"
                                style={{
                                    scaleX,
                                    scaleY,
                                    transformOrigin: 'center',
                                }}
                            />
                        </mask>

                        {/* Core Solid Gradient */}
                        <radialGradient id="fluid-clean-core">
                            <stop offset="0%" stopColor="white" />
                            <stop offset="75%" stopColor="white" />
                            <stop offset="100%" stopColor="transparent" />
                        </radialGradient>

                        {/* Trail Soft Feathered Gradient */}
                        <radialGradient id="trail-feather-gradient">
                            <stop offset="0%" stopColor="white" stopOpacity="0.4" />
                            <stop offset="40%" stopColor="white" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                </svg>

                {/* Base Dark Outline Layer */}
                <h1
                    className="text-[9.5vw] sm:text-[11vw] font-black leading-none uppercase text-transparent tracking-tighter whitespace-nowrap block w-full"
                    style={{
                        WebkitTextStroke: '1px rgba(255, 255, 255, 0.15)',
                    }}
                >
                    {BRAND_TEXT}
                </h1>

                {/* Pure Solid White Liquid Mask Layer */}
                <motion.h1
                    className="absolute inset-0 text-[9.5vw] sm:text-[11vw] font-black leading-none uppercase text-white tracking-tighter pointer-events-none py-2 sm:py-4 transition-opacity duration-300 whitespace-nowrap block w-full"
                    style={{
                        opacity: isHovered ? 1 : 0,
                        mask: 'url(#clean-liquid-mask)',
                        WebkitMask: 'url(#clean-liquid-mask)',
                    }}
                >
                    {BRAND_TEXT}
                </motion.h1>
            </motion.div>
        </footer>
    );
}

export default React.memo(Footer);