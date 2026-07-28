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
import data from "../../../public/data.json";

const projects = data.projects;

export default function RecentProjects() {
    const targetRef = useRef<HTMLDivElement>(null);

    // 1. Scroll Progress Binding
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ['start start', 'end end'],
    });

    // Smooth physics for 180Hz displays
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 200,
        damping: 30,
        restDelta: 0.001,
    });

    // 2. Dynamic Animations based on Scroll
    const bgTextX = useTransform(smoothProgress, [0, 1], ['0%', '-40%']);
    const innerScrollY = useTransform(smoothProgress, [0, 0.42], ['0%', '-55%']);
    const secondInnerScrollY = useTransform(smoothProgress, [0.58, 1], ['0%', '-55%']);

    // 3D Flip Math
    const cardRotateX = useTransform(smoothProgress, [0.42, 0.58], [0, 180]);
    const cardScale = useTransform(smoothProgress, [0.42, 0.5, 0.58], [1, 0.94, 1]);

    // Glass Reflection Lens
    const shineOpacity = useTransform(smoothProgress, [0.43, 0.5, 0.57], [0, 1, 0]);
    const shineX = useTransform(smoothProgress, [0.42, 0.58], ['-100%', '200%']);

    // Mouse Tilt Effects (Subtle Interactive Parallax)
    const mouseX = useSpring(0, { stiffness: 150, damping: 20 });
    const mouseY = useSpring(0, { stiffness: 150, damping: 20 });

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXVal = e.clientX - rect.left - width / 2;
        const mouseYVal = e.clientY - rect.top - height / 2;

        mouseX.set((mouseXVal / width) * 8); // Max 8deg tilt
        mouseY.set((mouseYVal / height) * -8);
    }

    function handleMouseLeave() {
        mouseX.set(0);
        mouseY.set(0);
    }

    return (
        <section ref={targetRef} className="relative h-[400vh]">
            <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden">

                {/* Subtle Clean Dark Ambient Aura */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-white/[0.02] blur-[150px] pointer-events-none" />

                {/* Animated Background Ticker */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full flex items-center overflow-hidden pointer-events-none z-0">
                    <motion.div
                        style={{ x: bgTextX }}
                        className="whitespace-nowrap flex gap-12 items-center select-none will-change-transform opacity-15"
                    >
                        <span className="text-[14vw] font-black tracking-tighter text-white uppercase font-mono leading-none">
                            FEATURED PROJECTS • {projects[0].title} • {projects[1].title} • CRAFTED WITH PRECISION
                        </span>
                    </motion.div>
                </div>

                <Container id="projects" className="relative z-10 w-full flex flex-col items-center gap-1 sm:gap-2">

                    {/* Header */}
                    <div className="text-center shrink-0 flex flex-col items-center">
                        <H1 className="tracking-tight text-xl sm:text-2xl md:text-4xl font-extrabold text-white">
                            Recent Projects
                        </H1>
                    </div>

                    {/* 3D Perspective Container */}
                    <div
                        className="w-full flex justify-center items-center [perspective:1400px]"
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                    >
                        {/* Main Interactive Flip Card */}
                        <motion.div
                            style={{
                                rotateX: cardRotateX,
                                rotateY: mouseX,
                                scale: cardScale,
                            }}
                            className="relative w-full max-w-3xl h-[60vh] max-h-[460px] min-h-[360px] rounded-2xl bg-[#0a0a0a] [transform-style:preserve-3d] border border-white/10"
                        >

                            {projects.map((project, index) => {
                                const isSecond = index === 1;
                                const innerScroll = isSecond ? secondInnerScrollY : innerScrollY;
                                const stepText = isSecond ? '02 / 02' : '01 / 02';
                                const architectureLabel = isSecond ? 'Backend Architecture' : 'Live Architecture';
                                const descText = isSecond
                                    ? 'High-availability multi-client backend platform integrated with Supabase, tailored for dynamic medical workflows.'
                                    : 'A dynamic web application featuring modular architecture, seamless state orchestration, and fluid scroll interactions.';
                                const cardExtraClass = isSecond
                                    ? '[transform:rotateX(180deg)]'
                                    : '';
                                const paddingTopClass = isSecond ? 'pt-7 sm:pt-8' : '';
                                const featureTitle = isSecond ? 'Production Ready' : 'Engineered Feature';
                                const featureDesc = isSecond
                                    ? 'Engineered for concurrent user access and low-latency database queries.'
                                    : 'Scroll down smoothly to flip the card and explore the medical platform architecture.';

                                return (
                                    <div
                                        key={project.id}
                                        className={`absolute inset-0 w-full h-full flex flex-col overflow-hidden bg-[#0d0d0d] rounded-2xl [backface-visibility:hidden] [webkit-backface-visibility:hidden] ${cardExtraClass}`}
                                    >
                                        {/* Glass Reflection */}
                                        <motion.div
                                            style={{
                                                opacity: shineOpacity,
                                                x: shineX,
                                            }}
                                            className="absolute inset-0 z-40 pointer-events-none w-[50%] h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12 blur-md will-change-transform"
                                        />

                                        {/* Window Header Bar */}
                                        <div className="flex items-center justify-between px-5 py-3 bg-[#141414] border-b border-white/5 z-20 shrink-0">
                                            <div className="flex items-center gap-2">
                                                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
                                            </div>
                                            <div className="px-3 py-1 rounded-md bg-black/50 border border-white/10 flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                                <span className="text-neutral-400 text-xs font-mono tracking-wide">
                                                    {project.domain}
                                                </span>
                                            </div>
                                            <span className="text-[11px] font-mono text-neutral-500 font-semibold">{stepText}</span>
                                        </div>

                                        {/* Content Body */}
                                        <div className={`relative flex-1 w-full overflow-hidden p-5 sm:p-7 ${paddingTopClass}`}>
                                            <motion.div style={{ y: innerScroll }} className="space-y-5">
                                                <div className="space-y-2 border-b border-white/10 pb-4">
                                                    <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-neutral-300 text-xs font-mono">
                                                        <span>{architectureLabel}</span>
                                                    </div>
                                                    <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                                                        {project.title}
                                                    </h2>
                                                    <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-xl">
                                                        {descText}
                                                    </p>
                                                </div>

                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="h-28 rounded-xl bg-white/[0.03] p-4 border border-white/5 flex flex-col justify-between">
                                                        <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider">
                                                            {project.metrics.label.includes('Score') ? 'Performance' : project.metrics.label.includes('DB') ? 'Database' : 'Performance'}
                                                        </span>
                                                        <div>
                                                            <span className="text-xl sm:text-2xl font-black text-white block">
                                                                {project.metrics.val}
                                                            </span>
                                                            <span className="text-[11px] text-neutral-400">
                                                                {project.metrics.label}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="h-28 rounded-xl bg-white/[0.03] p-4 border border-white/5 flex flex-col justify-between">
                                                        <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider">
                                                            {project.arch.label.includes('Active') ? 'Security' : 'Architecture'}
                                                        </span>
                                                        <div>
                                                            <span className="text-sm sm:text-base font-bold text-white block">
                                                                {project.arch.val}
                                                            </span>
                                                            <span className="text-[11px] text-neutral-400">
                                                                {project.arch.label}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
                                                    <h4 className="text-white font-semibold text-xs sm:text-sm">
                                                        {featureTitle}
                                                    </h4>
                                                    <p className="text-neutral-400 text-xs leading-relaxed">
                                                        {featureDesc}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        </div>

                                        {/* Footer Bar */}
                                        <div className="flex justify-between items-center px-5 py-3 bg-[#121212] border-t border-white/5 z-20 shrink-0">
                                            <span className="text-white text-xs font-semibold">{project.title}</span>
                                            <div className="flex gap-1.5">
                                                {project.tech.map((t) => (
                                                    <span
                                                        key={t}
                                                        className="text-[10px] font-mono bg-white/5 border border-white/10 text-neutral-300 px-2 py-0.5 rounded-md"
                                                    >
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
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