'use client'
import React, { ReactNode } from 'react';
import { containerVariants } from '@/app/components/about/about-header';
import { motion, HTMLMotionProps } from 'framer-motion';

interface HeaderProps extends Omit<HTMLMotionProps<"h1">, "children"> {
    children: ReactNode;
    subtitle?: string;
    className?: string;
}

function H1({ children, subtitle, className = '', ...props }: HeaderProps) {
    return (
        <div className="w-full flex flex-col justify-center items-center gap-2 pb-7 text-center">
            <motion.h1
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`tracking-tight md:text-6xl text-4xl font-extrabold text-white ${className}`}
                {...props}
            >
                {children}
            </motion.h1>

            {subtitle && (
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="text-neutral-400 text-sm md:text-base max-w-xl font-normal"
                >
                    {subtitle}
                </motion.p>
            )}
        </div>
    );
}

export default React.memo(H1);