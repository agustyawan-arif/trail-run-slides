import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import { FullBleedPhoto } from '../ui/FullBleedPhoto';

export const Slide20HardestPoint = ({ slide }: { slide: SlideContent }) => {
  const [step, setStep] = useState(0);
  const { isOverview } = usePresentation();

  useEventListener('keydown', (e: KeyboardEvent) => {
    if (isOverview) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      if (step < 1) {
        e.stopPropagation();
        setStep(1);
      }
    }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      if (step > 0) {
        e.stopPropagation();
        setStep(0);
      }
    }
  }, undefined, { capture: true });

  return (
    <FullBleedPhoto alt="Heaviest Moment" src="/assets/photos/heaviest-moment.jpg">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-16">
         <div className="max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
               <h2 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tight leading-tight">
                 "Di sini saya sempat berhenti."
               </h2>
            </motion.div>

            <AnimatePresence>
               {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 2, delay: 0.5 }}
                    className="mt-12"
                  >
                     <p className="text-4xl md:text-6xl font-display text-sunrise tracking-tight font-bold italic">
                       "...buat ngatur napas."
                     </p>
                  </motion.div>
               )}
            </AnimatePresence>
         </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-stone text-sm text-center">
         {step < 1 ? "Tekan Kanan untuk lanjut" : "Lanjut ke slide berikutnya"}
      </div>
    </FullBleedPhoto>
  );
};
