'use client';
import React from 'react';
import { motion } from 'framer-motion';
import data from '../../../public/data.json';

const { row1, row2 } = data.marquee;

function InfiniteMarquee() {
    return (
        <div className="w-full py-4 overflow-hidden flex flex-col space-y-2.5 select-none">

            {/* Row 1: Left to Right */}
            <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
                <motion.div
                    animate={{ x: ['0%', '-33.333%'] }}
                    transition={{
                        repeat: Infinity,
                        ease: 'linear',
                        duration: 28,
                    }}
                    className="flex flex-nowrap items-center gap-3.5 shrink-0 pr-3.5"
                >
                    {[...row1, ...row1, ...row1].map((item, index) => (
                        <div
                            key={`row1-${index}`}
                            className="flex items-center gap-3.5 group cursor-default shrink-0"
                        >
                            <span className="text-neutral-400 group-hover:text-white text-xs sm:text-sm font-mono font-medium tracking-tight transition-colors duration-200">
                                {item}
                            </span>
                            <span className="text-neutral-700/80 text-[10px] font-mono select-none">
                                /
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Row 2: Right to Left */}
            <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
                <motion.div
                    animate={{ x: ['-33.333%', '0%'] }}
                    transition={{
                        repeat: Infinity,
                        ease: 'linear',
                        duration: 28,
                    }}
                    className="flex flex-nowrap items-center gap-3.5 shrink-0 pr-3.5"
                >
                    {[...row2, ...row2, ...row2].map((item, index) => (
                        <div
                            key={`row2-${index}`}
                            className="flex items-center gap-3.5 group cursor-default shrink-0"
                        >
                            <span className="text-neutral-400 group-hover:text-white text-xs sm:text-sm font-mono font-medium tracking-tight transition-colors duration-200">
                                {item}
                            </span>
                            <span className="text-neutral-700/80 text-[10px] font-mono select-none">
                                +
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>

        </div>
    );
}

export default React.memo(InfiniteMarquee);