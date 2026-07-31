import React from 'react';
import { motion } from 'framer-motion';

export const BuildingStack = ({ count, active }: { count: number; active: boolean }) => {
  // If count is very high (e.g. 17), we might stack them densely.
  // A single building is roughly 30px high in this SVG abstraction.
  const buildings = Array.from({ length: Math.round(count) });

  return (
    <div className="relative w-24 h-full flex flex-col-reverse items-center justify-start pb-8">
      {buildings.map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: active ? 1 : 0.3, 
            y: 0 
          }}
          transition={{ 
            delay: active ? i * 0.05 : 0, 
            duration: 0.3 
          }}
          className="relative flex justify-center -mb-2" // Negative margin to stack them closely
        >
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
             {/* Simple building shape */}
             <rect x="5" y="10" width="30" height="30" fill={active ? "var(--color-sunrise)" : "var(--color-stone)"} opacity={active ? 1 : 0.2} />
             <rect x="10" y="5" width="20" height="5" fill={active ? "var(--color-sunrise)" : "var(--color-stone)"} opacity={active ? 1 : 0.2} />
             {/* Windows */}
             <rect x="10" y="15" width="4" height="6" fill="var(--color-near-black)" opacity="0.5"/>
             <rect x="18" y="15" width="4" height="6" fill="var(--color-near-black)" opacity="0.5"/>
             <rect x="26" y="15" width="4" height="6" fill="var(--color-near-black)" opacity="0.5"/>
             <rect x="10" y="25" width="4" height="6" fill="var(--color-near-black)" opacity="0.5"/>
             <rect x="18" y="25" width="4" height="6" fill="var(--color-near-black)" opacity="0.5"/>
             <rect x="26" y="25" width="4" height="6" fill="var(--color-near-black)" opacity="0.5"/>
          </svg>
        </motion.div>
      ))}
      {/* Tooltip/badge removed to avoid spoiling the final punchline */}
    </div>
  );
};
