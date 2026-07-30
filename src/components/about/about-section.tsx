'use client';
import React from 'react';
import { motion, Variants } from 'framer-motion';
import AboutHeader from './about-header';
import Container from '@/shared/_components/container';
import { Code2, Zap, Palette, Layers } from 'lucide-react';
import BentoCard from './about-bento-card';

// Variants مع استخدام as const للـ ease عشان TypeScript ما يعترضش
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
};

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1] as const,
        },
    },
};

function AboutSection() {
    return (
        <Container id="services" className="py-24">
            <AboutHeader />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: "-100px" }}
                className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 min-h-[550px] mt-12 perspective-1000"
            >
                {/* Column 1 */}
                <div className="flex flex-col gap-4 h-full">
                    <motion.div variants={cardVariants} className="flex-1 flex flex-col">
                        <BentoCard
                            className="flex-1 min-h-[320px]"
                            title="Engineering Architecture"
                            subtitle="Crafting scalable, modern frontends using React, TSX, and Tailwind CSS."
                            icon={Code2}
                        >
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
                    </motion.div>

                    <motion.div variants={cardVariants} className="flex flex-col">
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
                    </motion.div>
                </div>

                {/* Column 2 */}
                <div className="flex flex-col gap-4 h-full">
                    <motion.div variants={cardVariants} className="flex flex-col">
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
                    </motion.div>

                    <motion.div variants={cardVariants} className="flex-1 flex flex-col">
                        <BentoCard
                            className="flex-1 min-h-[320px]"
                            title="Scalable Systems"
                            subtitle="Modular component structures built for large-scale enterprise production."
                            icon={Layers}
                        >
                            <div className="relative w-full h-28 flex items-center justify-center">
                                <div className="absolute w-3/4 h-16 rounded-xl bg-white/5 border border-white/10 -translate-y-4 scale-90" />
                                <div className="absolute w-3/4 h-16 rounded-xl bg-white/10 border border-white/15 -translate-y-2 scale-95 backdrop-blur-sm" />
                                <div className="absolute w-3/4 h-16 rounded-xl bg-white/15 border border-white/25 shadow-xl flex items-center justify-center backdrop-blur-md">
                                    <span className="text-xs font-mono text-white/80">Design System Core</span>
                                </div>
                            </div>
                        </BentoCard>
                    </motion.div>
                </div>
            </motion.div>
        </Container>
    );
}

export default React.memo(AboutSection);