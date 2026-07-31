import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FullBleedPhoto } from '../ui/FullBleedPhoto';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';

export const Slide9PowerHiking = ({ slide }: { slide: SlideContent }) => {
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
    <FullBleedPhoto alt="Power Hiking" src="/assets/photos/power-hiking.jpg">
      <div className="flex flex-col items-start w-full max-w-4xl">
        <motion.div 
          className="h-32 relative flex items-end"
        >
          <AnimatePresence mode="wait">
            {step === 0 ? (
              <motion.h2 
                key="lari"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                transition={{ duration: 0.5 }}
                className="text-6xl md:text-8xl font-display font-bold text-white/50"
              >
                Bukan selalu lari
              </motion.h2>
            ) : (
              <motion.h2 
                key="hiking"
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.8, type: "spring" }}
                className="text-7xl md:text-9xl font-display font-bold text-sunrise tracking-tighter uppercase"
              >
                Power Hiking
              </motion.h2>
            )}
          </AnimatePresence>
        </motion.div>
        
        {step === 1 && (
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="text-2xl md:text-4xl text-warm-white font-sans mt-8 leading-relaxed max-w-3xl"
          >
            Di tanjakan curam, <span className="font-bold text-sunrise">berjalan cepat</span> sering lebih efisien daripada memaksa berlari.
          </motion.p>
        )}
      </div>
    </FullBleedPhoto>
  );
};
