'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface CircularProgressProps {
    percentage: number;
    size?: number;
    strokeWidth?: number;
}

export const CircularProgress = React.memo(({ percentage, size = 36, strokeWidth = 3 }: CircularProgressProps) => {
    // The sizes translate to a 36x36 viewBox where we use the SVG coordinate space 
    // to map to the 128x128px HTML element.
    const radius = 16; // 18 - 2 (leaving room for stroke) half of 36 is 18
    const center = 18;

    return (
        <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle
                    cx={center} cy={center} r={radius}
                    fill="none" stroke="rgba(0,0,0,0.03)" strokeWidth={strokeWidth}
                />
                <motion.circle
                    initial={{ strokeDasharray: "0 100" }}
                    animate={{ strokeDasharray: `${percentage} 100` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    cx={center} cy={center} r={radius} fill="none"
                    stroke="var(--color-apple-accent)" strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    pathLength="100"
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-[#1D1D1F]">
                    {Math.round(percentage)}%
                </span>
                <p className="text-[9px] font-black text-apple-secondary uppercase tracking-tighter">Engagement</p>
            </div>
        </div>
    );
});

CircularProgress.displayName = 'CircularProgress';
export default CircularProgress;
