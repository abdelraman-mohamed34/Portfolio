'use client';

import React, { useRef } from 'react';
import {
    motion,
    useScroll,
    useTransform,
    useSpring,
} from 'framer-motion';
import Container from '@/shared/_components/container';
import H1 from '@/shared/_components/h1';
import data from "./../../public/data.json";
import Image from 'next/image';

interface Project {
    id?: string | number;
    title: string;
    domain: string;
    banner?: string;
    metrics: { val: string; label: string };
    arch: { val: string; label: string };
    tech: string[];
}

const projects = data.projects as Project[];

export default function RecentProjects() {
    const targetRef = useRef<HTMLDivElement>(null);

    // 1. Scroll Progress Binding
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ['start start', 'end end'],
    });

    // 🌊 Smooth & Slower Physics Dynamics
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 180, // تقليل الصلابة لجعل الحركة أبطأ وهادئة
        damping: 35,    // زيادة التخميد لمنع التسارع الفجائي
        restDelta: 0.001,
    });

    // 2. Dynamic Animations Timeline
    const bgTextX = useTransform(smoothProgress, [0, 1], ['0%', '-40%']);

    /* =========================================================
       TIMELINE & EXPANSION ANIMATIONS
       ========================================================= */
    const innerScrollY = useTransform(smoothProgress, [0, 0.1, 0.38, 0.42], ['0%', '0%', '-25%', '-25%']);
    const secondInnerScrollY = useTransform(smoothProgress, [0.58, 0.64, 0.92, 1], ['0%', '0%', '-25%', '-25%']);

    // 🐢 Smooth & Slow Expansion: استخدام نطاق أوسع لتأخير وتنعيم الفتح
    const clipPathFirst = useTransform(
        smoothProgress,
        [0.08, 0.35], // نطاق أوسع يضمن استغراق مسافة سكرول أطول للانفتاح
        ['inset(65% 5% 5% 5% round 16px)', 'inset(0% 0% 0% 0% round 16px)']
    );

    // 🐢 Smooth & Slow Expansion للبطاقة الثانية
    const clipPathSecond = useTransform(
        smoothProgress,
        [0.60, 0.85],
        ['inset(65% 5% 5% 5% round 16px)', 'inset(0% 0% 0% 0% round 16px)']
    );

    const cardRotateX = useTransform(smoothProgress, [0.42, 0.58], [0, 180]);
    const cardScale = useTransform(smoothProgress, [0.42, 0.5, 0.58], [1, 0.94, 1]);

    const shineOpacity = useTransform(smoothProgress, [0.43, 0.5, 0.57], [0, 1, 0]);
    const shineX = useTransform(smoothProgress, [0.42, 0.58], ['-100%', '200%']);

    return (
        <section ref={targetRef} className="relative h-[400vh]">
            <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden">

                {/* Ambient Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[700px] h-[300px] sm:h-[500px] rounded-full bg-white/[0.02] blur-[100px] sm:blur-[150px] pointer-events-none" />

                {/* Dynamic Background Ticker */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full flex items-center overflow-hidden pointer-events-none z-0">
                    <motion.div
                        style={{ x: bgTextX }}
                        className="whitespace-nowrap flex gap-12 items-center select-none will-change-transform opacity-15"
                    >
                        <span className="text-[14vw] font-black tracking-tighter text-white uppercase font-mono leading-none">
                            FEATURED PROJECTS • {projects[0]?.title} • {projects[1]?.title} • CRAFTED WITH PRECISION
                        </span>
                    </motion.div>
                </div>

                <Container id="projects" className="relative z-10 w-full flex flex-col items-center gap-3 sm:gap-4 px-4 sm:px-6">

                    {/* Header */}
                    <div className="text-center shrink-0 flex flex-col items-center">
                        <H1 className="tracking-tight text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
                            Recent Projects
                        </H1>
                    </div>

                    {/* 3D Container */}
                    <div className="w-full flex justify-center items-center [perspective:1400px]">
                        <motion.div
                            style={{
                                rotateX: cardRotateX,
                                scale: cardScale,
                            }}
                            className="relative w-full max-w-3xl h-[72vh] sm:h-[70vh] max-h-[520px] sm:max-h-[500px] min-h-[420px] sm:min-h-[360px] rounded-2xl bg-[#0a0a0a] [transform-style:preserve-3d] border border-white/10 will-change-transform"
                        >

                            {projects.map((project, index) => {
                                const isSecond = index === 1;
                                const innerScroll = isSecond ? secondInnerScrollY : innerScrollY;
                                const clipAnimation = isSecond ? clipPathSecond : clipPathFirst;
                                const architectureLabel = isSecond ? 'Backend Architecture' : 'Live Architecture';
                                const descText = isSecond
                                    ? 'High-availability multi-client backend platform integrated with Supabase, tailored for dynamic medical workflows.'
                                    : 'A dynamic web application featuring modular architecture, seamless state orchestration, and fluid scroll interactions.';
                                const cardExtraClass = isSecond ? '[transform:rotateX(180deg)]' : '';

                                return (
                                    <div
                                        key={project.id || index}
                                        className={`absolute inset-0 w-full h-full flex flex-col overflow-hidden bg-[#0d0d0d] rounded-2xl [backface-visibility:hidden] [webkit-backface-visibility:hidden] ${cardExtraClass}`}
                                    >
                                        {/* Glass Lens Reflection */}
                                        <motion.div
                                            style={{
                                                opacity: shineOpacity,
                                                x: shineX,
                                            }}
                                            className="absolute inset-0 z-40 pointer-events-none w-[50%] h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12 blur-md will-change-transform"
                                        />

                                        {/* Content Body (Text & Metrics) */}
                                        <div className="relative flex-1 w-full overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden p-4 sm:p-7">
                                            <motion.div style={{ y: innerScroll }} className="space-y-3 sm:space-y-4">
                                                <div className="space-y-1.5 sm:space-y-2 border-b border-white/10 pb-2.5 sm:pb-3">
                                                    <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-neutral-300 text-[10px] sm:text-xs font-mono">
                                                        <span>{architectureLabel}</span>
                                                    </div>
                                                    <h2 className="text-xl sm:text-3xl font-bold text-white tracking-tight">
                                                        {project.title}
                                                    </h2>
                                                    <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-xl">
                                                        {descText}
                                                    </p>
                                                </div>

                                                <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                                                    <div className="h-20 sm:h-24 rounded-xl bg-white/[0.03] p-2.5 sm:p-3.5 border border-white/5 flex flex-col justify-between">
                                                        <span className="text-[9px] sm:text-[10px] text-neutral-500 font-mono uppercase tracking-wider">
                                                            Performance
                                                        </span>
                                                        <div>
                                                            <span className="text-base sm:text-xl font-black text-white block">
                                                                {project.metrics?.val}
                                                            </span>
                                                            <span className="text-[10px] sm:text-[11px] text-neutral-400 truncate block">
                                                                {project.metrics?.label}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="h-20 sm:h-24 rounded-xl bg-white/[0.03] p-2.5 sm:p-3.5 border border-white/5 flex flex-col justify-between">
                                                        <span className="text-[9px] sm:text-[10px] text-neutral-500 font-mono uppercase tracking-wider">
                                                            Architecture
                                                        </span>
                                                        <div>
                                                            <span className="text-xs sm:text-sm font-bold text-white block truncate">
                                                                {project.arch?.val}
                                                            </span>
                                                            <span className="text-[10px] sm:text-[11px] text-neutral-400 truncate block">
                                                                {project.arch?.label}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </div>

                                        {/* Expanding Image Overlay */}
                                        {project.banner && project.banner.trim() !== '' ? (
                                            <motion.div
                                                style={{
                                                    clipPath: clipAnimation,
                                                }}
                                                className="absolute -inset-[1px] z-30 pointer-events-none rounded-2xl overflow-hidden transform-gpu will-change-[clip-path]"
                                            >
                                                <Image
                                                    src={project.banner}
                                                    alt={`${project.domain || project.title} banner`}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 800px"
                                                    className="object-cover"
                                                    priority={index === 0}
                                                />
                                                {/* Text Overlay Gradient */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-6">
                                                    <h3 className="text-white font-bold text-xl sm:text-2xl drop-shadow-md">
                                                        {project.title}
                                                    </h3>
                                                    <p className="text-neutral-300 text-xs sm:text-sm font-mono mt-1">
                                                        {project.domain}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        ) : null}

                                    </div>
                                );
                            })}
                        </motion.div>
                    </div>
                </Container>
            </div>
        </section>
    );
}