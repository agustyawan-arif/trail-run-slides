import React from 'react';
import { motion } from 'framer-motion';
import { FullBleedPhoto } from '../ui/FullBleedPhoto';
import { AnimatedWords } from '../ui/AnimatedWords';
import { SlideContent } from '@/data/slides';

export const Slide1Cover = ({ slide }: { slide: SlideContent }) => {
  return (
    <FullBleedPhoto alt="Cover Trail" src="/assets/photos/cover-trail.jpg">
      <div className="flex flex-col items-start w-full">
        {/* Topographic Lines Animation Placeholder */}
        <motion.div 
          className="absolute inset-0 z-[-1] opacity-20 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 2 }}
        >
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
             <defs>
               <pattern id="topo" width="200" height="200" patternUnits="userSpaceOnUse">
                 <path d="M 0 100 Q 50 150 100 100 T 200 100" fill="none" stroke="currentColor" strokeWidth="1" className="text-stone opacity-50"/>
                 <path d="M 0 50 Q 50 0 100 50 T 200 50" fill="none" stroke="currentColor" strokeWidth="1" className="text-stone opacity-30"/>
                 <path d="M 0 150 Q 50 200 100 150 T 200 150" fill="none" stroke="currentColor" strokeWidth="1" className="text-stone opacity-40"/>
               </pattern>
             </defs>
             <rect width="100%" height="100%" fill="url(#topo)" />
          </svg>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mb-6"
        >
          <h1 className="text-6xl md:text-8xl font-display font-bold leading-[1.1] max-w-4xl text-warm-white">
            <AnimatedWords text={slide.title || ""} delay={0.5} />
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <p className="text-2xl md:text-3xl font-sans text-stone max-w-2xl">
            {slide.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-12 text-sm uppercase tracking-widest text-sunrise font-mono bg-near-black/50 backdrop-blur px-4 py-2 rounded-full border border-sunrise/30"
        >
          Nexus Sharing Session | Arif Agustyawan
        </motion.div>
      </div>
    </FullBleedPhoto>
  );
};
