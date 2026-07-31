import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';

export const Slide10BasicPrep = ({ slide }: { slide: SlideContent }) => {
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

  const points = [
    "Sudah nyaman lari 5–10 km",
    "Mulai hiking",
    "Coba trail pendek",
    "Latihan tanjakan",
    "Cari teman / komunitas"
  ];

  return (
    <div className="flex flex-col h-full w-full">
      <SlideHeader title={slide.title || ""} />
      
      <div className="flex-1 relative flex items-center pt-24 px-12">
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <motion.path 
            d="M50,150 C150,150 250,50 350,150 S500,250 650,150 S800,50 950,150"
            fill="none"
            stroke="var(--color-white)"
            strokeOpacity={0.1}
            strokeWidth="4"
            strokeDasharray="8 8"
          />
          <motion.path 
            d="M50,150 C150,150 250,50 350,150 S500,250 650,150 S800,50 950,150"
            fill="none"
            stroke="var(--color-sunrise)"
            strokeWidth="4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: step / 5 }}
            transition={{ duration: 0.5 }}
          />
        </svg>

        {points.map((pt, i) => {
          const isVisible = step >= i + 1;
          const positions = [
             { x: 15, y: 35 },
             { x: 30, y: 15 },
             { x: 45, y: 65 },
             { x: 65, y: 15 },
             { x: 85, y: 55 }
          ];
          
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.5 }}
              transition={{ type: "spring", bounce: 0.4 }}
              className="absolute flex flex-col items-center gap-4"
              style={{
                 left: `${positions[i].x}%`,
                 top: `${positions[i].y}%`,
                 transform: 'translate(-50%, -50%)'
              }}
            >
              <div className="w-8 h-8 rounded-full bg-sunrise border-4 border-near-black" />
              <div className="bg-near-black/80 px-4 py-2 rounded-lg border border-white/10 shadow-xl whitespace-nowrap text-xl font-bold font-display">
                {pt}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="text-stone text-sm text-center mt-auto">
        {step < 5 ? "Tekan Kanan untuk melihat rute" : "Lanjut ke slide berikutnya"}
      </div>
    </div>
  );
};
