import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';

export const Slide13Fueling = ({ slide }: { slide: SlideContent }) => {
  const [step, setStep] = useState(0);
  const { isOverview } = usePresentation();

  useEventListener('keydown', (e: KeyboardEvent) => {
    if (isOverview) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      if (step < 5) {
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

  const items = [
    { label: "Gel", x: 20 },
    { label: "Kurma", x: 40 },
    { label: "Pisang", x: 60 },
    { label: "Energy Bar", x: 80 }
  ];

  return (
    <div className="flex flex-col h-full w-full">
      <SlideHeader title={slide.title || ""} />
      
      <div className="flex-1 flex flex-col justify-center items-center mt-12 relative">
         <div className="w-full max-w-5xl h-1 bg-stone/20 rounded-full relative">
            <motion.div 
              className="absolute left-0 h-full bg-sunrise rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${Math.min(step * 25, 100)}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />

            {items.map((item, i) => {
               const isVisible = step >= i + 1;
               return (
                 <div key={i} className="absolute top-1/2 -translate-y-1/2" style={{ left: `${item.x}%` }}>
                    <motion.div 
                      className="w-4 h-4 bg-near-black border-4 border-sunrise rounded-full relative z-10"
                      initial={{ scale: 0 }}
                      animate={{ scale: isVisible ? 1 : 0 }}
                      transition={{ delay: 0.2 }}
                    />
                    <motion.div 
                      className="absolute top-8 left-1/2 -translate-x-1/2 text-2xl font-display font-bold text-warm-white whitespace-nowrap bg-white/5 px-4 py-2 rounded-lg border border-white/10"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
                      transition={{ delay: 0.3 }}
                    >
                      {item.label}
                    </motion.div>
                    
                    {/* Time indicator */}
                    <motion.div 
                      className="absolute bottom-8 left-1/2 -translate-x-1/2 text-sm font-mono text-stone whitespace-nowrap"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: isVisible ? 1 : 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      Menit {(i + 1) * 30}
                    </motion.div>
                 </div>
               );
            })}
         </div>

         <AnimatePresence>
           {step === 5 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-32 bg-near-black border border-white/20 px-8 py-6 rounded-2xl text-center shadow-2xl"
              >
                 <p className="text-4xl font-display text-sunrise tracking-tight font-bold">
                   Trail runner makan setiap 30–45 menit.
                 </p>
              </motion.div>
           )}
         </AnimatePresence>
      </div>

      <div className="text-stone text-sm text-center mt-auto">
         {step < 5 ? "Tekan Kanan untuk lanjut perjalanan" : "Lanjut ke slide berikutnya"}
      </div>
    </div>
  );
};
