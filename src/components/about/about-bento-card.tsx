import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

export default function BentoCard({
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