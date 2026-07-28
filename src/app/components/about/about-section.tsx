'use client';
import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import AboutHeader from './about-header';
import Container from '@/shared/_components/container';
import { Code2, Zap, Palette, Layers, ArrowUpRight } from 'lucide-react';

// Card Component with 3D Tilt & Dynamic Spotlight Effect
function BentoCard({
    children,
    className = '',
    title,
    subtitle,
    icon: Icon
}: {
    children?: React.ReactNode;
    className?: string;
    title: string;
    subtitle: string;
    icon: React.ElementType;
}) {
    const cardRef = useRef<HTMLDivElement>(null);

    // Mouse coordinates relative to card
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth physics for 3D rotation
    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), { stiffness: 300, damping: 25 });
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), { stiffness: 300, damping: 25 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        const currentX = (e.clientX - rect.left) / width - 0.5;
        const currentY = (e.clientY - rect.top) / height - 0.5;

        mouseX.set(currentX);
        mouseY.set(currentY);

        // Update spotlight CSS variables
        cardRef.current.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        cardRef.current.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
            }}
            className={`group relative rounded-2xl bg-neutral-900/60 border border-white/10 p-6 flex flex-col justify-between overflow-hidden backdrop-blur-xl transition-colors duration-500 hover:border-white/25 ${className}`}
        >
            {/* Dynamic Cursor Spotlight Effect */}
            <div
                className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                    background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.08), transparent 40%)`,
                }}
            />

            {/* Header Content inside Card */}
            <div className="z-10 flex items-start justify-between">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white group-hover:scale-110 group-hover:border-white/30 transition-all duration-300">
                    <Icon className="w-5 h-5 text-neutral-200" />
                </div>
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0">
                    <ArrowUpRight className="w-4 h-4 text-white" />
                </div>
            </div>

            {/* Center Custom Graphic Slot */}
            <div className="my-auto z-10 w-full py-2">
                {children}
            </div>

            {/* Card Titles */}
            <div className="z-10 mt-auto">
                <h3 className="text-lg font-bold text-white tracking-tight group-hover:translate-x-1 transition-transform duration-300">
                    {title}
                </h3>
                <p className="text-xs text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
                    {subtitle}
                </p>
            </div>
        </motion.div>
    );
}

function AboutSection() {
    return (
        <Container id="services" className="py-24">
            <AboutHeader />

            {/* Bento Grid Container */}
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 min-h-[550px] mt-12 perspective-1000">

                {/* Column 1 */}
                <div className="flex flex-col gap-4 h-full">
                    {/* Card 1: Large */}
                    <BentoCard
                        className="flex-1 min-h-[320px]"
                        title="Engineering Architecture"
                        subtitle="Crafting scalable, modern frontends using React, TSX, and Tailwind CSS."
                        icon={Code2}
                    >
                        {/* Interactive Code Preview Visual */}
                        <div className="w-full rounded-xl bg-black/60 border border-white/10 p-4 font-mono text-[11px] text-neutral-300 space-y-2 shadow-2xl">
                            <div className="flex items-center gap-1.5 mb-3">
                                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                                <span className="text-neutral-500 text-[10px] ml-2">App.tsx</span>
                            </div>
                            <p className="text-purple-400">const <span className="text-blue-300">Architecture</span> = () =&gt; &#123;</p>
                            <p className="pl-4 text-neutral-400">return (</p>
                            <p className="pl-8 text-emerald-400">&lt;<span className="text-white">HighPerformanceEngine</span> scale=&#123;true&#125; /&gt;</p>
                            <p className="pl-4 text-neutral-400">);</p>
                            <p className="text-purple-400">&#125;;</p>
                        </div>
                    </BentoCard>

                    {/* Card 2: Small */}
                    <BentoCard
                        className="h-[200px]"
                        title="Lightning Speed"
                        subtitle="Optimized bundle size, 60fps animations, and zero lag."
                        icon={Zap}
                    >
                        <div className="flex items-center justify-between px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                            <span className="text-xs font-mono text-neutral-400">Lighthouse Score</span>
                            <span className="text-2xl font-black font-mono text-emerald-400">100%</span>
                        </div>
                    </BentoCard>
                </div>

                {/* Column 2 */}
                <div className="flex flex-col gap-4 h-full">
                    {/* Card 3: Small */}
                    <BentoCard
                        className="h-[200px]"
                        title="Fluid Motion & FX"
                        subtitle="Next-level interactive UI physics with Framer Motion."
                        icon={Palette}
                    >
                        <div className="w-full h-12 flex items-center justify-center gap-2">
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                                className="w-8 h-8 rounded-lg bg-white/10 border border-white/20"
                            />
                            <motion.div
                                animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                                className="w-8 h-8 rounded-full bg-gradient-to-tr from-white/20 to-white/5 border border-white/30"
                            />
                        </div>
                    </BentoCard>

                    {/* Card 4: Large */}
                    <BentoCard
                        className="flex-1 min-h-[320px]"
                        title="Scalable Systems"
                        subtitle="Modular component structures built for large-scale enterprise production."
                        icon={Layers}
                    >
                        {/* Layered Cards Stack Visual */}
                        <div className="relative w-full h-28 flex items-center justify-center">
                            <div className="absolute w-3/4 h-16 rounded-xl bg-white/5 border border-white/10 -translate-y-4 scale-90" />
                            <div className="absolute w-3/4 h-16 rounded-xl bg-white/10 border border-white/15 -translate-y-2 scale-95 backdrop-blur-sm" />
                            <div className="absolute w-3/4 h-16 rounded-xl bg-white/15 border border-white/25 shadow-xl flex items-center justify-center backdrop-blur-md">
                                <span className="text-xs font-mono text-white/80">Design System Core</span>
                            </div>
                        </div>
                    </BentoCard>
                </div>

            </div>
        </Container>
    );
}

export default React.memo(AboutSection);