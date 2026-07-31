import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';

export const Slide19Memories = ({ slide }: { slide: SlideContent }) => {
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

  const moments = [
    { label: "Sunrise", span: "col-span-2 row-span-2" },
    { label: "Kabut", span: "col-span-1 row-span-2" },
    { label: "Volunteer", span: "col-span-1 row-span-1" },
    { label: "Pelari lain", span: "col-span-1 row-span-1" },
    { label: "View", span: "col-span-1 row-span-2" },
    { label: "Obrolan tanjakan", span: "col-span-2 row-span-1" },
  ];

  return (
    <div className="absolute inset-0 bg-near-black flex flex-col p-8 md:p-16 lg:p-24 overflow-hidden">
      
      <AnimatePresence mode="wait">
        {step === 0 ? (
           <motion.div
             key="opening"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0, scale: 1.1 }}
             transition={{ duration: 1 }}
             className="flex-1 flex items-center justify-center"
           >
             <h2 className="text-6xl md:text-8xl font-display font-bold text-white tracking-tight">
               Bukan medal. Tapi...
             </h2>
           </motion.div>
        ) : (
           <motion.div
             key="grid"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 1 }}
             className="flex-1 grid grid-cols-4 grid-rows-3 gap-4"
           >
              {moments.map((moment, i) => {
                 const isVisible = step > i;
                 return (
                   <motion.div
                     key={i}
                     initial={{ opacity: 0, scale: 0.9 }}
                     animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.9 }}
                     transition={{ duration: 0.8, ease: "easeOut" }}
                     className={`bg-forest/50 rounded-xl border border-white/10 relative overflow-hidden flex items-end p-6 ${moment.span}`}
                   >
                      {/* Photo Placeholder */}
                      <div className="absolute inset-0 bg-stone/5 flex items-center justify-center opacity-30">
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Photo Placeholder</span>
                      </div>
                      
                      <h3 className="text-2xl md:text-3xl font-display font-bold text-warm-white relative z-10 drop-shadow-md">
                        {moment.label}
                      </h3>
                   </motion.div>
                 );
              })}
           </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-stone text-sm text-center">
         {step < 6 ? "Tekan Kanan untuk melihat momen" : "Lanjut ke slide berikutnya"}
      </div>
    </div>
  );
};
