'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

function HeroSection() {
    const scrollToSection = (e: React.MouseEvent<HTMLButtonElement>, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            const offset = 50;
            const elementPosition = element.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section id="about" className="relative w-full h-screen bg-[#0a0a0a] overflow-hidden flex items-center justify-center p-4 md:p-6">

            {/* Main Wrapper Container Card with Warm Background Gradient */}
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative w-full h-full rounded-[32px] overflow-hidden bg-gradient-to-b from-amber-600 via-orange-600 to-amber-700 flex flex-col justify-between p-8 md:p-14 shadow-2xl"
            >

                {/* Top Spacer for Navbar clearance */}
                <div className="w-full h-12" />

                {/* Content Grid Area */}
                <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 my-auto">

                    {/* Left Side: Bio & CTA Button */}
                    <div className="lg:col-span-5 flex flex-col items-start text-left z-20">
                        <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-md leading-relaxed font-normal">
                            I design and build high-converting websites and scalable architectures with modern web technologies.
                        </p>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => scrollToSection(e, 'contact')}
                            className="mt-8 px-6 py-3.5 rounded-full bg-white text-black font-semibold text-sm flex items-center gap-2 hover:bg-neutral-100 transition-colors shadow-lg cursor-pointer"
                        >
                            Start Your Project
                            <ArrowUpRight className="w-4 h-4" />
                        </motion.button>
                    </div>

                    {/* Right Side / Center: Profile Image Container */}
                    <div className="lg:col-span-7 relative flex items-center justify-end w-full h-full">
                        <div className="relative w-full h-[350px] sm:h-[450px] rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="/path-to-your-image.png"
                                alt="Abdelrahman Mohamed Sayed"
                                fill
                                className="object-cover object-top"
                                priority
                            />
                        </div>
                    </div>

                </div>

                {/* Big Name Typography across the bottom */}
                <div className="relative z-20 w-full text-center pb-2">
                    <h1 className="text-5xl sm:text-7xl lg:text-9xl font-black text-white tracking-tighter drop-shadow-lg uppercase">
                        Abdelrahman
                    </h1>
                </div>

            </motion.div>

        </section>
    );
}

export default React.memo(HeroSection);