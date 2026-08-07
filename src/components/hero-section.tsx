'use client';

import { useState, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';
import ThreeDCarousel from './three-d-carousel';

function FakeBottomDetails() {
    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8, ease: 'easeOut' }}
                className="absolute bottom-6 left-6 text-white/90 text-[13px] font-medium leading-snug z-40 tracking-wide font-sans pointer-events-none"
            >
                Velocity and <br />
                Fluid Dynamics
            </motion.div>
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1, duration: 0.6, ease: 'easeOut' }}
                className="absolute bottom-6 right-6 bg-black text-white text-xs font-bold px-4 py-2 flex items-center justify-center z-40 pointer-events-none rounded-sm"
            >
                100%
            </motion.div>
        </>
    );
}

export default function KineticHero() {
    const text = "MOMENTUM";
    const letterScales = [2.1, 2, 2.3, 2.1, 2.2, 2, 2.5, 2.2];

    const [isMounted, setIsMounted] = useState(false);
    const [triggers, setTriggers] = useState<number[]>(Array(text.length).fill(0));

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!isMounted) return;

        let timerId: NodeJS.Timeout;
        let isActive = true;

        const triggerRandomLetter = () => {
            if (!isActive) return;

            const randomIndex = Math.floor(Math.random() * text.length);

            setTriggers(prev => {
                const next = [...prev];
                next[randomIndex] += 1;
                return next;
            });

            const randomRestTime = Math.random() * 3000 + 3000;
            timerId = setTimeout(triggerRandomLetter, randomRestTime);
        };

        timerId = setTimeout(triggerRandomLetter, 1200);

        return () => {
            isActive = false;
            clearTimeout(timerId);
        };
    }, [isMounted, text.length]);

    const containerVariants: Variants = {
        hidden: { opacity: 0, y: '-120vh' },
        visible: {
            opacity: 1,
            y: '0vh',
            transition: {
                duration: 1.4,
                ease: [0.16, 1, 0.3, 1]
            }
        },
    };

    return (
        <main id="about" className="relative w-full h-screen bg-[#FF5500] text-white overflow-hidden select-none">
            {/* Kinetic Typography Container */}
            <div className="absolute inset-0 z-10 w-full h-full flex justify-center items-start px-4 sm:px-12 pt-16 sm:pt-20 pointer-events-none">
                <motion.h1
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full flex justify-between items-start font-extrabold text-[12vw] sm:text-[13.5vw] leading-[0.0] sm:leading-[0.4] -tracking-wider uppercase text-white select-none whitespace-nowrap"
                    style={{
                        fontFamily: 'var(--font-anton), sans-serif',
                    }}
                >
                    {text.split('').map((char, index) => {
                        const baseScale = letterScales[index] || 2;
                        const stretchedScale = baseScale * 1.25;

                        return (
                            <motion.span
                                key={index}
                                initial={{
                                    y: 0,
                                    scaleY: 0.2,
                                    opacity: 1,
                                }}
                                animate={{
                                    y: 0,
                                    scaleY: triggers[index] === 0 ? baseScale : [baseScale, stretchedScale, baseScale],
                                }}
                                transition={
                                    triggers[index] === 0
                                        ? {
                                            duration: 1.2,
                                            ease: [0.16, 1, 0.3, 1],
                                        }
                                        : {
                                            duration: 1.8,
                                            ease: "easeInOut",
                                        }
                                }
                                className="inline-block origin-top text-center transform-gpu will-change-transform"
                            >
                                {char === ' ' ? '\u00A0' : char}
                            </motion.span>
                        );
                    })}
                </motion.h1>
            </div>

            {/* 3D Interactive Carousel Layer */}
            <ThreeDCarousel />

            {/* Sub-details / Status */}
            <FakeBottomDetails />
        </main>
    );
}