import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import clsx from 'clsx';

export const Slide18RaceDay = ({ slide }: { slide: SlideContent }) => {
  const [step, setStep] = useState(0);
  const { isOverview } = usePresentation();

  useEventListener('keydown', (e: KeyboardEvent) => {
    if (isOverview) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      if (step < 4) {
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

  const stages = [
    { label: "Bangun", x: 10, y: 50 },
    { label: "Start", x: 30, y: 40 },
    { label: "CP", x: 50, y: 60 },
    { label: "Summit", x: 70, y: 20 },
    { label: "Finish", x: 90, y: 50 }
  ];

  return (
    <div className="flex flex-col h-full w-full">
      <SlideHeader title={slide.title || ""} />
      
      <div className="flex-1 relative flex items-center justify-center mt-12 w-full max-w-6xl mx-auto">
         {/* Winding Route Timeline */}
         <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
            <motion.path 
              d="M10,50 C20,50 20,40 30,40 C40,40 40,60 50,60 C60,60 60,20 70,20 C80,20 80,50 90,50"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <motion.path 
              d="M10,50 C20,50 20,40 30,40 C40,40 40,60 50,60 C60,60 60,20 70,20 C80,20 80,50 90,50"
              fill="none"
              stroke="var(--color-sunrise)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: step / 4 }}
              transition={{ duration: 0.5 }}
            />
         </svg>

         {stages.map((stage, i) => {
            const isActive = step >= i;
            const isCurrent = step === i;
            return (
              <motion.div
                key={i}
                className="absolute flex flex-col items-center"
                style={{ left: `${stage.x}%`, top: `${stage.y}%`, transform: 'translate(-50%, -50%)' }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: isActive ? 1 : 0.5, scale: isActive ? 1 : 0.8 }}
              >
                 {/* Photo Slot */}
                 <div className={clsx(
                   "w-32 h-32 rounded-xl overflow-hidden border-2 flex items-center justify-center bg-forest relative transition-colors duration-300",
                   isCurrent ? "border-sunrise shadow-[0_0_30px_rgba(242,140,82,0.3)]" : "border-white/20",
                   isActive ? "opacity-100" : "opacity-0"
                 )}>
                    <div className="text-white/30 text-xs font-mono">Photo</div>
                 </div>
                 
                 <div className="mt-4 bg-near-black/80 px-4 py-1 rounded-full border border-white/10 text-xl font-bold font-display backdrop-blur">
                   {stage.label}
                 </div>
              </motion.div>
            )
         })}
      </div>

      <div className="text-stone text-sm text-center mt-auto">
         {step < 4 ? "Tekan Kanan untuk melihat timeline" : "Lanjut ke slide berikutnya"}
      </div>
    </div>
  );
};
