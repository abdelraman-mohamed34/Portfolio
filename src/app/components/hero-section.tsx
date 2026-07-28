'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, Variants } from 'framer-motion';
import { ArrowUpRight, Terminal, Sparkles, Code2, Cpu, Activity, Zap } from 'lucide-react';
import Image from 'next/image';

// Variants للتحريك
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.1,
        },
    },
};

const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

function InteractiveSpotlight() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springX = useSpring(mouseX, { damping: 30, stiffness: 200 });
    const springY = useSpring(mouseY, { damping: 30, stiffness: 200 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // تفعيل التأثير فقط إذا كانت الشاشة كبيرة (Desktop) والمدخل ماوس حقيقي
            const isDesktop = window.innerWidth >= 1024 && window.matchMedia('(pointer: fine)').matches;
            if (!isDesktop) return;

            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <motion.div
            className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300 hidden lg:block"
            style={{
                background: useTransform(
                    [springX, springY],
                    ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, rgba(249, 115, 22, 0.08), transparent 80%)`
                ),
            }}
        />
    );
}

function MagneticButton({ children, className, onClick }: { children: React.ReactNode; className?: string; onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void }) {
    const ref = useRef<HTMLButtonElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springX = useSpring(x, { damping: 15, stiffness: 150 });
    const springY = useSpring(y, { damping: 15, stiffness: 150 });

    const handleMouseMove = (e: React.MouseEvent) => {
        // تعطيل الحركة المغناطيسية على الشاشات التي تعتمد على اللمس فقط
        if (!ref.current || window.matchMedia('(pointer: coarse)').matches) return;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        x.set((e.clientX - (left + width / 2)) * 0.35);
        y.set((e.clientY - (top + height / 2)) * 0.35);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.button
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: springX, y: springY }}
            whileTap={{ scale: 0.96 }}
            onClick={onClick}
            className={className}
        >
            {children}
        </motion.button>
    );
}

function Holographic3DCard() {
    const cardRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);

    const rotateX = useSpring(useTransform(mouseY, [0, 1], [15, -15]), { damping: 25, stiffness: 180 });
    const rotateY = useSpring(useTransform(mouseX, [0, 1], [-15, 15]), { damping: 25, stiffness: 180 });

    const glowX = useTransform(mouseX, [0, 1], ['0%', '100%']);
    const glowY = useTransform(mouseY, [0, 1], ['0%', '100%']);

    const handleMouseMove = (e: React.MouseEvent) => {
        // تفعيل حركة الـ 3D فقط على شاشات الديسك توب (lg: 1024px+) والأجهزة التي تعمل بماوس دقيق
        const isDesktop = window.innerWidth >= 1024 && window.matchMedia('(pointer: fine)').matches;
        if (!cardRef.current || !isDesktop) return;

        const rect = cardRef.current.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width);
        mouseY.set((e.clientY - rect.top) / rect.height);
    };

    const handleMouseLeave = () => {
        mouseX.set(0.5);
        mouseY.set(0.5);
    };

    return (
        <div className="w-full h-full flex items-center justify-center [perspective:1200px]">
            <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                }}
                variants={fadeUpVariants}
                className="relative w-full max-w-[360px] sm:max-w-[420px] aspect-[4/5] rounded-3xl p-[1px] bg-gradient-to-b from-white/20 via-white/5 to-transparent shadow-[0_0_50px_rgba(249,115,22,0.15)] group cursor-pointer"
            >
                {/* Glow Overlay - يعمل في الماوس فقط عبر hover */}
                <motion.div
                    className="absolute inset-0 rounded-3xl opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                        background: `radial-gradient(400px circle at ${glowX} ${glowY}, rgba(249,115,22,0.25), transparent 60%)`,
                    }}
                />

                <div className="relative w-full h-full rounded-3xl overflow-hidden bg-[#0d0d0d] flex flex-col justify-between p-4 lg:[transform:translateZ(20px)] border border-white/10">

                    {/* Visual Header */}
                    <div className="flex items-center justify-between z-10 lg:[transform:translateZ(30px)]">
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 border border-white/10 backdrop-blur-md">
                            <Cpu className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
                            <span className="text-[10px] font-mono text-neutral-300 tracking-wider uppercase">System Active</span>
                        </div>
                        <div className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_10px_#f97316]" />
                    </div>

                    {/* Image Area */}
                    <div className="relative w-full h-[65%] rounded-2xl overflow-hidden border border-white/5 my-auto lg:group-hover:border-orange-500/30 transition-colors duration-500">
                        <Image
                            src="/IMG-20250331-WA0009.jpg"
                            alt="Abdelrahman Mohamed Sayed"
                            fill
                            className="object-cover object-top filter grayscale lg:group-hover:grayscale-0 lg:group-hover:scale-105 transition-all duration-700 ease-out"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent opacity-80" />
                    </div>

                    {/* Bottom Floating Info Badge */}
                    <div className="z-10 p-3 rounded-xl bg-neutral-900/90 border border-white/10 backdrop-blur-xl flex items-center justify-between lg:[transform:translateZ(40px)] shadow-2xl">
                        <div className="flex flex-col">
                            <span className="text-white text-xs font-bold tracking-wide">Abdelrahman M. Sayed</span>
                            <span className="text-[10px] text-orange-400 font-mono flex items-center gap-1">
                                <Zap className="w-3 h-3" /> Core Architect
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-orange-500/10 border border-orange-500/20">
                            <Activity className="w-3 h-3 text-orange-500" />
                            <span className="text-[10px] font-mono text-neutral-300">TSX / Tailwind v4</span>
                        </div>
                    </div>

                </div>
            </motion.div>
        </div>
    );
}

function HeroSection() {
    const [titleHovered, setTitleHovered] = useState(false);

    const scrollToSection = (e: React.MouseEvent<HTMLButtonElement>, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="about" className="relative w-full min-h-screen bg-[#050505] text-white overflow-hidden flex flex-col justify-between p-6 sm:p-10 lg:p-12">

            {/* Spotlight Canvas */}
            <InteractiveSpotlight />

            {/* Grid Pattern Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

            {/* Main Hero Content Area */}
            <motion.main
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative z-10 w-full my-auto py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
                {/* Left Typography & CTA Column */}
                <div className="lg:col-span-7 flex flex-col items-start space-y-8">

                    <motion.div variants={fadeUpVariants} className="sm:inline-flex hidden items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-mono">
                        <Sparkles className="w-3.5 h-3.5" /> High-End Web Architecture & Motion
                    </motion.div>

                    {/* Dynamic Kinetic Typography */}
                    <motion.h1
                        variants={fadeUpVariants}
                        onMouseEnter={() => setTitleHovered(true)}
                        onMouseLeave={() => setTitleHovered(false)}
                        className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] text-left cursor-default"
                    >
                        Crafting{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-200 to-orange-500 animate-gradient">
                            High-Performance
                        </span>{' '}
                        Architecture & Dynamic Interfaces.
                    </motion.h1>

                    <motion.p variants={fadeUpVariants} className="text-neutral-400 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed text-left font-normal">
                        Engineering scalable Next.js systems, high-frequency state management, and fluid 3D interactions with zero compromise on runtime performance.
                    </motion.p>

                    {/* Interactive CTAs Optimized for Mobile & Desktop */}
                    <motion.div
                        variants={fadeUpVariants}
                        className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
                    >
                        <a
                            href="https://wa.me/201021079171"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-neutral-300 hover:text-white transition-colors duration-200"
                        >
                            <MagneticButton
                                className="w-full sm:w-auto px-7 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold text-sm flex items-center justify-center gap-3 shadow-[0_0_25px_rgba(249,115,22,0.3)] hover:shadow-[0_0_35px_rgba(249,115,22,0.5)] transition-all cursor-pointer"
                            >
                                <span>Start Project</span>
                                <ArrowUpRight className="w-4 h-4" />
                            </MagneticButton>
                        </a>

                        <MagneticButton
                            onClick={(e) => scrollToSection(e, 'projects')}
                            className="w-full sm:w-auto px-7 py-3.5 sm:py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-sm flex items-center justify-center gap-3 hover:bg-white/10 transition-all cursor-pointer backdrop-blur-xl"
                        >
                            <Code2 className="w-4 h-4 text-orange-400" />
                            <span>Explore Work</span>
                        </MagneticButton>
                    </motion.div>

                </div>

                {/* Right Interactive 3D Holographic Card */}
                <div className="lg:col-span-5 flex justify-center items-center">
                    <Holographic3DCard />
                </div>
            </motion.main>

            {/* Footer Specifications Bar - Mobile Friendly Layout */}
            <motion.footer
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative z-10 w-full pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] sm:text-xs font-mono text-neutral-500"
            >
                {/* Terminal Location Tag */}
                <motion.div variants={fadeUpVariants} className="flex items-center gap-2 text-neutral-400">
                    <Terminal className="w-4 h-4 text-orange-500 shrink-0" />
                    <span className="tracking-wider">LOC: EGYPT • GLOBAL REMOTE</span>
                </motion.div>

                {/* Tech Metrics - Balanced Grid for Mobile */}
                <motion.div
                    variants={fadeUpVariants}
                    className="w-full md:w-auto flex items-center justify-between md:justify-end gap-3 sm:gap-6 pt-2 md:pt-0 border-t border-white/5 md:border-t-0"
                >
                    <span className="whitespace-nowrap">FPS: <span className="text-neutral-300">OPTIMIZED</span></span>
                    <span className="text-neutral-700">•</span>
                    <span className="whitespace-nowrap">FRAMEWORK: <span className="text-neutral-300">NEXT.JS 15</span></span>
                    <span className="text-neutral-700">•</span>
                    <span className="whitespace-nowrap">© {new Date().getFullYear()}</span>
                </motion.div>
            </motion.footer>

        </section>
    );
}

export default React.memo(HeroSection);