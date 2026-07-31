import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import { FullBleedPhoto } from '../ui/FullBleedPhoto';

export const Slide17MyFirstRace = ({ slide }: { slide: SlideContent }) => {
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

  const reasons = [
    { label: "View", y: 20 },
    { label: "Challenge", y: 40 },
    { label: "Bucket list", y: 60 },
    { label: "Ingin menguji hasil latihan", y: 80 }
  ];

  return (
    <FullBleedPhoto alt="Merbabu Race" src="/assets/photos/race-day-01.jpg">
      <div className="absolute inset-0 p-8 md:p-16 lg:p-24 flex flex-col justify-center max-w-7xl mx-auto pointer-events-none">
        <motion.h2 
          className="text-5xl md:text-7xl font-display font-bold text-white max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Jadi... Saya Memilih <span className="text-sunrise">Merbabu</span>
        </motion.h2>

        <div className="mt-16 flex gap-12">
          {reasons.map((r, i) => {
             const isVisible = step > i;
             return (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
                 className="bg-near-black/60 border border-white/20 px-6 py-3 rounded-lg backdrop-blur-sm shadow-xl"
               >
                  <span className="text-xl font-display font-bold text-warm-white">{r.label}</span>
               </motion.div>
             )
          })}
        </div>
      </div>
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-stone text-sm text-center">
         {step < 4 ? "Tekan Kanan untuk melihat alasan" : "Lanjut ke slide berikutnya"}
      </div>
    </FullBleedPhoto>
  );
};
