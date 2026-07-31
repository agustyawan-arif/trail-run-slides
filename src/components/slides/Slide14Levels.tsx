import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import clsx from 'clsx';

export const Slide14Levels = ({ slide }: { slide: SlideContent }) => {
  const [step, setStep] = useState(0);
  const { isOverview } = usePresentation();

  useEventListener('keydown', (e: KeyboardEvent) => {
    if (isOverview) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      if (step < 6) {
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

  const levels = [
    { label: "Fun Trail", height: 10, width: 40 },
    { label: "Short Trail", height: 25, width: 55 },
    { label: "Medium Trail", height: 45, width: 70 },
    { label: "Long Trail", height: 70, width: 85 },
    { label: "Ultra Trail", height: 95, width: 100 },
  ];

  return (
    <div className="flex flex-col h-full w-full">
      <SlideHeader title={slide.title || ""} />
      
      <div className="flex-1 relative flex items-end justify-center pb-12 overflow-hidden mt-12">
        {levels.map((level, i) => {
           const isActive = step > i;
           return (
             <motion.div
               key={i}
               initial={{ y: 200, opacity: 0 }}
               animate={{ y: isActive ? 0 : 200, opacity: isActive ? 1 : 0 }}
               transition={{ type: "spring", bounce: 0.4, delay: isActive ? i * 0.1 : 0 }}
               className={clsx(
                 "absolute bottom-0 border-t-2 rounded-t-[100%] flex flex-col items-center justify-start pt-4 transition-colors",
                 i === 4 ? "border-sunrise bg-sunrise/10 text-sunrise z-10" : "border-moss bg-moss/10 text-moss"
               )}
               style={{
                 height: `${level.height}%`,
                 width: `${level.width}%`,
                 zIndex: 5 - i // Larger items in back
               }}
             >
                <span className="text-xl md:text-3xl font-display font-bold px-4 bg-near-black rounded-full border border-white/10 mt-4">
                  {level.label}
                </span>
             </motion.div>
           );
        })}

        <AnimatePresence>
           {step === 6 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute z-20 bg-near-black/90 p-8 rounded-2xl border border-white/20 shadow-2xl backdrop-blur-md"
              >
                 <p className="text-5xl font-display font-bold text-white text-center tracking-tight">
                   Nggak semua trail run itu <span className="text-sunrise">ultra</span>.
                 </p>
              </motion.div>
           )}
        </AnimatePresence>
      </div>
      
      <div className="text-stone text-sm text-center mt-auto">
         {step < 6 ? "Tekan Kanan untuk melihat kategori" : "Lanjut ke slide berikutnya"}
      </div>
    </div>
  );
};
