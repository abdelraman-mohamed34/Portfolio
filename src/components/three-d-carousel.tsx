'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useMotionValue, useTransform, useSpring, animate } from 'framer-motion';

interface CardItem {
    id: number;
    title: string;
    role: string;
    image: string;
}

const CARDS_DATA: CardItem[] = [
    { id: 1, title: 'Eli Zohadan', role: 'Curator', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80' },
    { id: 2, title: 'Biance Ramirez', role: 'Artist', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80' },
    { id: 3, title: 'Marco Bennett', role: 'Director', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80' },
    { id: 4, title: 'Elena Rostova', role: 'Designer', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80' },
    { id: 5, title: 'Alex Rivers', role: 'Developer', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80' },
    { id: 6, title: 'Sarah Jenkins', role: 'Producer', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=80' },
    { id: 7, title: 'David Miller', role: 'Animator', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80' },
    { id: 8, title: 'Chloe Grace', role: 'Creative', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80' },
];

const RADIUS = 200;
const PERSPECTIVE_VAL = '1400px';
const AUTO_PLAY_INTERVAL = 2000;

export default function ThreeDCarousel() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isMounted, setIsMounted] = useState(false);
    const [isInteracting, setIsInteracting] = useState(false);

    // استخدام Hooks داخل الكومبوننت بأمان تام بعد الـ Mount
    const x = useMotionValue(0);
    const rotationValue = useTransform(x, [-400, 400], [-360, 360]);
    const smoothRotation = useSpring(rotationValue, { damping: 35, stiffness: 120 });

    const count = CARDS_DATA.length;
    const angleStep = 360 / count;

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const snapToNearestCard = useCallback(() => {
        const currentRot = rotationValue.get();
        const nearestIndex = Math.round(currentRot / angleStep);
        const targetRot = nearestIndex * angleStep;

        animate(rotationValue, targetRot, {
            type: 'spring',
            damping: 30,
            stiffness: 130,
        });
    }, [rotationValue, angleStep]);

    useEffect(() => {
        if (!isMounted || isInteracting) return;

        const interval = setInterval(() => {
            const currentRot = rotationValue.get();
            const nearestIndex = Math.round(currentRot / angleStep);
            const targetRot = (nearestIndex - 1) * angleStep;

            animate(rotationValue, targetRot, {
                type: 'spring',
                damping: 25,
                stiffness: 100,
            });
        }, AUTO_PLAY_INTERVAL);

        return () => clearInterval(interval);
    }, [isMounted, isInteracting, rotationValue, angleStep]);

    // إرجاع عنصر فارغ تماماً أثناء مرحلة الـ SSR والـ Prerendering لمنع خطأ الـ window
    if (!isMounted) {
        return <div className="absolute inset-0 w-full h-full pointer-events-none" />;
    }

    return (
        <motion.div
            ref={containerRef}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full flex items-center justify-center select-none z-30 pointer-events-auto overflow-hidden"
        >
            <div
                className="relative w-full h-full flex items-center justify-center"
                style={{ perspective: PERSPECTIVE_VAL, transformStyle: 'preserve-3d' }}
            >
                <div
                    className="relative flex items-center justify-center translate-y-10"
                    style={{
                        transform: 'rotateX(15deg) rotateZ(-15deg)',
                        transformStyle: 'preserve-3d',
                    }}
                >
                    <motion.div
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0}
                        onDragStart={() => setIsInteracting(true)}
                        onDrag={(_, info) => x.set(x.get() + info.delta.x * 1.5)}
                        onDragEnd={() => {
                            setIsInteracting(false);
                            snapToNearestCard();
                        }}
                        style={{
                            rotateY: smoothRotation,
                            transformStyle: 'preserve-3d',
                        }}
                        className="relative flex items-center justify-center"
                    >
                        {CARDS_DATA.map((card, index) => {
                            const angle = index * angleStep;

                            return (
                                <motion.div
                                    key={card.id}
                                    style={{
                                        transform: `rotateY(${angle}deg) translateZ(${RADIUS}px)`,
                                        transformStyle: 'preserve-3d',
                                    }}
                                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140px] h-[220px] bg-[#111111]/95 border border-white/20 rounded-xl p-3 flex flex-col justify-between backdrop-blur-md text-white pointer-events-auto cursor-grab active:cursor-grabbing"
                                >
                                    <div className="flex justify-between items-center text-[10px] text-neutral-400 font-mono">
                                        <span>0{card.id}</span>
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d00]" />
                                    </div>

                                    <div>
                                        <h3 className="text-xs font-bold tracking-wide truncate">{card.title}</h3>
                                        <p className="text-[10px] text-neutral-400 mt-0.5">{card.role}</p>
                                    </div>

                                    <div className="w-full h-24 bg-neutral-900 rounded-lg overflow-hidden border border-white/10 relative">
                                        <img
                                            src={card.image}
                                            alt={card.title}
                                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-tr from-[#ff4d00]/25 to-transparent pointer-events-none" />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}