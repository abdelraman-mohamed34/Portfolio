'use client';
import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import data from '../../../public/data.json';
import Container from '@/shared/_components/container';
import H1 from '@/shared/_components/h1';

const { testimonials } = data;

function Testimonials() {
    const targetRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const [scrollRange, setScrollRange] = useState(0);

    // حساب مسافة الإزاحة الفعلية بالبكسل بدقة
    useEffect(() => {
        const calculateScrollRange = () => {
            if (trackRef.current) {
                const totalWidth = trackRef.current.scrollWidth;
                const containerWidth = trackRef.current.clientWidth;
                setScrollRange(totalWidth - containerWidth);
            }
        };

        calculateScrollRange();
        window.addEventListener('resize', calculateScrollRange);
        return () => window.removeEventListener('resize', calculateScrollRange);
    }, []);

    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ['start start', 'end end'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 90,
        damping: 22,
        restDelta: 0.001,
    });

    const x = useTransform(smoothProgress, [0, 1], [0, -scrollRange]);

    return (
        <section ref={targetRef} className="relative h-[350vh]">
            <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden">

                {/* 1. حركة ظهور السكشن الرئيسي بالكامل عند الوصول إليه */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full flex flex-col items-center"
                >
                    <Container id="testimonials" className="relative z-10 w-full flex flex-col gap-10">

                        {/* Header */}
                        <div className="text-center shrink-0 flex flex-col items-center">
                            <H1 subtitle="Simple, structured process is what gets you results.">
                                Process is everything
                            </H1>
                        </div>

                        {/* Horizontal Slider Track Wrapper */}
                        <div
                            ref={trackRef}
                            className="w-full overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
                        >
                            <motion.div
                                style={{ x }}
                                className="flex gap-6 w-max items-stretch px-6 sm:px-12"
                            >
                                {testimonials.map((t, index) => (
                                    <motion.article
                                        key={t.id || index}
                                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                                        className="w-[340px] sm:w-[440px] border border-white/10 rounded-2xl p-7 flex flex-col justify-between shrink-0 hover:border-white/20 transition-all duration-300 backdrop-blur-md bg-[#0d0d0d]"
                                    >
                                        <div>
                                            <div className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center mb-6 text-neutral-300">
                                                <svg
                                                    width="18"
                                                    height="18"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2H4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2h3c0 4-2 6-4 6" />
                                                    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2h3c0 4-2 6-4 6" />
                                                </svg>
                                            </div>

                                            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-normal">
                                                "{t.quote}"
                                            </p>
                                        </div>
                                    </motion.article>
                                ))}
                            </motion.div>
                        </div>

                        {/* Footer Text */}
                        <div className="text-center shrink-0 mt-2">
                            <p className="text-neutral-500 text-xs sm:text-sm font-mono tracking-wide">
                                I am alongside you at every step for a seamless experience.
                            </p>
                        </div>

                    </Container>
                </motion.div>

            </div>
        </section>
    );
}

export default React.memo(Testimonials);