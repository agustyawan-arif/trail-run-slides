import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideContent } from '@/data/slides';
import { StepDots } from '../ui/StepDots';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';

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
    <div className="absolute inset-0 w-full h-full bg-near-black overflow-hidden">
      {/* Full-bleed Photo Background */}
      <motion.img
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        src="/assets/photos/hardest-moment.jpg"
        alt="Titik Terberat"
        className="w-full h-full object-cover opacity-85"
      />

      {/* True Full-screen Dark Gradient (Smooth left to right) */}
      <div className="absolute inset-0 bg-gradient-to-r from-near-black/85 via-near-black/40 to-transparent pointer-events-none" />
      {/* Bottom gradient for step dots */}
      <div className="absolute inset-0 bg-gradient-to-t from-near-black/70 via-transparent to-transparent pointer-events-none" />

      {/* Text Container */}
      <div className="absolute inset-0 flex items-center justify-start pointer-events-none p-10 md:p-20 lg:p-28 max-w-7xl mx-auto">
        <div className="max-w-2xl text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
              "Ada momen fisik udah habis..."
            </h2>
          </motion.div>

          <AnimatePresence>
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.8 }}
                className="mt-6 md:mt-10"
              >
                <p className="text-3xl md:text-4xl lg:text-5xl font-display text-sunrise tracking-tight font-bold italic drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                  "...yang tersisa cuma niat buat nyelesaiin."
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <StepDots current={step} total={1} />
      </div>
    </div>
  );
};
