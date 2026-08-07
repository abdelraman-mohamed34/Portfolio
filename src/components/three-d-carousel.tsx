'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useMotionValue, useTransform, useSpring, animate } from 'framer-motion';
import Image from 'next/image';

interface CardItem {
    id: number;
    title: string;
    role: string;
    image: string;
    isOwner?: boolean;
}

const CARDS_DATA: CardItem[] = [
    { id: 2, title: 'HyperSearch Engine', role: 'Web Workers & TSX', image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&q=80' },
    { id: 3, title: 'Aether Medical MVP', role: 'Next.js & Supabase', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&q=80' },
    { id: 4, title: 'NovaScale UI', role: 'React & Tailwind V4', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80' },
    {
        id: 1,
        title: 'Abdelrahman M.',
        role: 'Frontend Architect',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80',
        isOwner: true
    },
    { id: 5, title: 'Pulse Core Engine', role: 'Rust Systems & MySQL', image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=400&q=80' },
    { id: 6, title: 'Apex Dashboard', role: 'Redux Toolkit & Zod', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80' },
    { id: 7, title: 'Nexus Portal', role: 'TypeScript Architecture', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80' },
];

const RADIUS = 210;
const PERSPECTIVE_VAL = '1100px';
const AUTO_PLAY_INTERVAL = 3200;
const CARD_SPACING = 190;

export default function ThreeDCarousel() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [animState, setAnimState] = useState<'hero' | 'border' | 'drop' | 'align' | 'wrap' | 'ready'>('hero');
    const [isInteracting, setIsInteracting] = useState(false);

    const dragX = useMotionValue(0);
    const rotationTarget = useTransform(dragX, [-500, 500], [-360, 360]);
    const smoothRotation = useSpring(rotationTarget, { damping: 26, stiffness: 80 });

    const count = CARDS_DATA.length;
    const centerIndex = Math.floor(count / 2);
    const angleStep = 360 / count;

    useEffect(() => {
        const t1 = setTimeout(() => setAnimState('border'), 900);
        const t2 = setTimeout(() => setAnimState('drop'), 1700);
        const t3 = setTimeout(() => setAnimState('align'), 2400);
        const t4 = setTimeout(() => setAnimState('wrap'), 3500);
        const t5 = setTimeout(() => setAnimState('ready'), 4600);

        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
            clearTimeout(t4);
            clearTimeout(t5);
        };
    }, []);

    const snapToNearestCard = useCallback(() => {
        const currentRot = rotationTarget.get();
        const nearestIndex = Math.round(currentRot / angleStep);
        const targetRot = nearestIndex * angleStep;

        animate(dragX, (targetRot / 360) * 500, {
            type: 'spring',
            damping: 24,
            stiffness: 110,
        });
    }, [dragX, rotationTarget, angleStep]);

    useEffect(() => {
        if (animState !== 'ready' || isInteracting) return;

        const interval = setInterval(() => {
            const currentRot = rotationTarget.get();
            const nearestIndex = Math.round(currentRot / angleStep);
            const targetRot = (nearestIndex - 1) * angleStep;

            animate(dragX, (targetRot / 360) * 500, {
                duration: 1.3,
                ease: [0.25, 1, 0.5, 1],
            });
        }, AUTO_PLAY_INTERVAL);

        return () => clearInterval(interval);
    }, [animState, isInteracting, dragX, rotationTarget, angleStep]);

    return (
        <div
            ref={containerRef}
            className="absolute inset-0 w-full h-full flex items-center justify-center select-none z-30 pointer-events-auto overflow-hidden"
        >
            <div
                className="relative w-full h-full flex items-center justify-center"
                style={{ perspective: PERSPECTIVE_VAL, transformStyle: 'preserve-3d' }}
            >
                <div
                    className="relative flex items-center justify-center translate-y-6"
                    style={{
                        transform: (animState === 'wrap' || animState === 'ready') ? 'rotateX(10deg) rotateZ(-13deg)' : 'rotateX(0deg) rotateZ(0deg)',
                        transformStyle: 'preserve-3d',
                        transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                >
                    <motion.div
                        drag={animState === 'ready' ? 'x' : false}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0}
                        onDragStart={() => setIsInteracting(true)}
                        onDrag={(_, info) => dragX.set(dragX.get() + info.delta.x * 1.1)}
                        onDragEnd={() => {
                            setIsInteracting(false);
                            snapToNearestCard();
                        }}
                        style={{
                            rotateY: animState === 'ready' ? smoothRotation : 0,
                            transformStyle: 'preserve-3d',
                        }}
                        className="relative flex items-center justify-center cursor-grab active:cursor-grabbing transform-gpu"
                    >
                        {CARDS_DATA.map((card, index) => {
                            const offsetFromCenter = index - centerIndex;
                            const cardAngle = offsetFromCenter * angleStep;
                            const flatXOffset = offsetFromCenter * CARD_SPACING;
                            const isOwnerCard = card.isOwner;

                            const isFlat = animState === 'hero' || animState === 'border' || animState === 'drop' || animState === 'align';
                            const isVisible = isOwnerCard || (animState !== 'hero' && animState !== 'border');

                            let transformString = '';
                            let scaleVal = 1;

                            if (isOwnerCard) {
                                if (animState === 'hero') {
                                    scaleVal = 1.7;
                                    transformString = `translateX(0px) translateY(0px) translateZ(250px) rotateY(0deg)`;
                                } else if (isFlat) {
                                    scaleVal = 1;
                                    transformString = `translateX(0px) translateY(0px) translateZ(0px) rotateY(0deg)`;
                                } else {
                                    scaleVal = 1;
                                    transformString = `translateX(0px) translateY(0px) rotateY(0deg) translateZ(${RADIUS}px)`;
                                }
                            } else {
                                if (animState === 'hero' || animState === 'border') {
                                    transformString = `translateX(${flatXOffset}px) translateY(-800px) translateZ(0px) rotateY(0deg)`;
                                } else if (isFlat) {
                                    transformString = `translateX(${flatXOffset}px) translateY(0px) translateZ(0px) rotateY(0deg)`;
                                } else {
                                    transformString = `translateX(0px) translateY(0px) rotateY(${cardAngle}deg) translateZ(${RADIUS}px)`;
                                }
                            }

                            const transitionDelay = !isOwnerCard && isFlat ? Math.abs(offsetFromCenter) * 0.11 : 0;

                            return (
                                <div
                                    key={card.id}
                                    style={{
                                        transform: `${transformString} scale(${scaleVal})`,
                                        transformStyle: 'preserve-3d',
                                        transition: `transform 1.1s cubic-bezier(0.16, 1, 0.3, 1) ${transitionDelay}s, opacity 0.6s ease ${transitionDelay}s`,
                                        opacity: isVisible ? 1 : 0,
                                        pointerEvents: isVisible ? 'auto' : 'none',
                                    }}
                                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] sm:w-[180px] h-[250px] sm:h-[270px] rounded-xl overflow-hidden p-3.5 flex flex-col justify-between backdrop-blur-xl text-white shadow-2xl bg-[#0d0d0d] transition-colors duration-300 ${isOwnerCard ? 'z-50 shadow-[0_10px_40px_rgba(0,0,0,0.8)]' : ''}`}
                                >

                                    {/* Image Container */}
                                    <Image
                                        src={card.image}
                                        alt={card.title}
                                        fill
                                        draggable={false}
                                        priority={isOwnerCard || index < 3}
                                        sizes="250px"
                                        className={`object-cover transition-all duration-500 ${!isOwnerCard ? 'grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105' : ''}`}
                                    />
                                </div>
                            );
                        })}
                    </motion.div>
                </div>
            </div >
        </div >
    );
}