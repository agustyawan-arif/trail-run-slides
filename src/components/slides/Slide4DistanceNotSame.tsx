import React from 'react';
import { motion } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';

export const Slide4DistanceNotSame = ({ slide }: { slide: SlideContent }) => {
  return (
    <div className="flex flex-col h-full w-full">
      <SlideHeader title={slide.title || ""} />
      
      <div className="flex-1 flex flex-col justify-center gap-16 px-8">
        
        {/* Road Running 10km */}
        <div className="flex items-center gap-12">
          <div className="w-48 text-right shrink-0">
             <div className="text-4xl font-display font-bold text-sky">10 km</div>
             <div className="text-xl text-stone mt-2">Road</div>
          </div>
          
          <div className="flex-1 relative h-32 flex items-center">
            {/* Flat profile */}
            <motion.div 
              className="absolute left-0 w-full h-1 bg-sky rounded-full origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>

          <div className="w-64 shrink-0 border-l border-white/10 pl-12 flex flex-col gap-2">
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 1 }}
               className="text-2xl font-mono text-warm-white"
             >
               +30 m
             </motion.div>
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 1.2 }}
               className="text-2xl font-mono text-warm-white/60"
             >
               ≈ 1 jam
             </motion.div>
          </div>
        </div>

        {/* Trail Running 10km */}
        <div className="flex items-center gap-12">
          <div className="w-48 text-right shrink-0">
             <div className="text-4xl font-display font-bold text-moss">10 km</div>
             <div className="text-xl text-stone mt-2">Trail</div>
          </div>
          
          <div className="flex-1 relative h-48 flex items-end py-4">
            {/* Jagged profile */}
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 1000 100">
               <motion.path 
                 d="M0,90 L100,80 L150,20 L200,60 L300,10 L350,50 L450,15 L500,40 L600,5 L700,45 L800,20 L900,70 L1000,80"
                 fill="none"
                 stroke="var(--color-moss)"
                 strokeWidth="4"
                 strokeLinecap="round"
                 strokeLinejoin="round"
                 initial={{ pathLength: 0 }}
                 animate={{ pathLength: 1 }}
                 transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
               />
               
               {/* Fill gradient */}
               <motion.path 
                 d="M0,90 L100,80 L150,20 L200,60 L300,10 L350,50 L450,15 L500,40 L600,5 L700,45 L800,20 L900,70 L1000,80 L1000,100 L0,100 Z"
                 fill="url(#trail-gradient)"
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 0.2 }}
                 transition={{ duration: 1, delay: 2.5 }}
               />
               <defs>
                 <linearGradient id="trail-gradient" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="0%" stopColor="var(--color-moss)" />
                   <stop offset="100%" stopColor="transparent" />
                 </linearGradient>
               </defs>
            </svg>
          </div>

          <div className="w-64 shrink-0 border-l border-white/10 pl-12 flex flex-col gap-2">
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 2.5 }}
               className="text-4xl font-mono font-bold text-sunrise"
             >
               +700 m
             </motion.div>
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 2.7 }}
               className="text-3xl font-mono text-warm-white"
             >
               ≈ 2–3 jam
             </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
};
