'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function LoaderScreen({ onLoadingComplete }: { onLoadingComplete: () => void }) {
    const [isAnimatingOut, setIsAnimatingOut] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsAnimatingOut(true);
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <motion.div
            initial={{ y: 0 }}
            animate={{ y: isAnimatingOut ? '-100%' : 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            onAnimationComplete={() => {
                if (isAnimatingOut) {
                    onLoadingComplete();
                }
            }}
            className="fixed inset-0 z-[9999] bg-[#FF5500] flex items-center justify-center overflow-hidden pointer-events-auto"
        />
    );
}