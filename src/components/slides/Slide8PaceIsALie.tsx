import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import clsx from 'clsx';

export const Slide8PaceIsALie = ({ slide }: { slide: SlideContent }) => {
  const [step, setStep] = useState(0);
  const { isOverview } = usePresentation();

  useEventListener('keydown', (e: KeyboardEvent) => {
    if (isOverview) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      if (step < 3) {
        e.stopPropagation();
        setStep(prev => prev + 1);
      }
    }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      if (step > 0) {
        e.stopPropagation();
        setStep(prev => prev - 1);
      }
    }
  }, undefined, { capture: true });

  return (
    <div className="flex flex-col h-full w-full">
      <SlideHeader title={slide.title || ""} />
      
      <div className="flex-1 flex gap-16 justify-center items-center">
         
         {/* Road Pace */}
         <motion.div 
           className="w-1/3 bg-black rounded-3xl border-4 border-stone/20 p-8 flex flex-col items-center justify-center aspect-square shadow-2xl relative overflow-hidden"
         >
            <div className="absolute top-4 w-12 h-1 bg-stone/20 rounded-full" />
            <div className="text-stone uppercase tracking-widest text-sm mb-4">Road</div>
            <div className="text-8xl font-mono font-bold text-sky">6:00</div>
            <div className="text-xl text-stone font-mono mt-2">min/km</div>
            <div className="mt-8 text-3xl font-display text-white">5 km</div>
         </motion.div>

         {/* Trail Pace */}
         <motion.div 
           className={clsx(
             "w-1/3 bg-black rounded-3xl border-4 p-8 flex flex-col items-center justify-center aspect-square shadow-2xl relative overflow-hidden transition-colors duration-500",
             step >= 1 ? "border-moss/50" : "border-stone/20"
           )}
         >
            <div className="absolute top-4 w-12 h-1 bg-stone/20 rounded-full" />
            <div className="text-stone uppercase tracking-widest text-sm mb-4">Trail</div>
            <div className="text-8xl font-mono font-bold text-moss">12:30</div>
            <div className="text-xl text-stone font-mono mt-2">min/km</div>
            <div className="mt-8 text-3xl font-display text-white">5 km</div>
            
            {/* The Reveal */}
            <AnimatePresence>
               {step >= 1 && (
                 <motion.div 
                   initial={{ scale: 0, opacity: 0 }}
                   animate={{ scale: 1, opacity: 1 }}
                   transition={{ type: "spring", bounce: 0.6 }}
                   className="absolute bottom-8 right-8 bg-sunrise text-near-black font-mono font-bold text-3xl px-4 py-2 rounded-lg rotate-12 shadow-xl"
                 >
                   +700 m
                 </motion.div>
               )}
            </AnimatePresence>
         </motion.div>
      </div>

      <div className="h-32 flex items-center justify-center relative">
         <AnimatePresence mode="wait">
            {step === 2 && (
              <motion.div 
                key="q1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-4xl font-display text-white text-center absolute"
              >
                Mana yang lebih capek?
              </motion.div>
            )}
            {step === 3 && (
              <motion.div 
                key="q2"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-5xl font-display text-sunrise font-bold text-center absolute"
              >
                Makanya trail runner jarang pamer pace.
              </motion.div>
            )}
         </AnimatePresence>
      </div>
      
      <div className="text-stone text-sm text-center mt-auto">
         {step < 3 ? "Tekan Kanan untuk lanjut" : "Lanjut ke slide berikutnya"}
      </div>
    </div>
  );
};
