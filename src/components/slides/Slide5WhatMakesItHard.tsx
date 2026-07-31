import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import clsx from 'clsx';
import { Mountain, CloudRain, Map, Navigation, Triangle } from 'lucide-react';

export const Slide5WhatMakesItHard = ({ slide }: { slide: SlideContent }) => {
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

  const obstacles = [
    { icon: <Triangle className="w-8 h-8" />, label: 'Batu', x: 20, y: 80 },
    { icon: <Map className="w-8 h-8" />, label: 'Akar', x: 40, y: 65 },
    { icon: <Mountain className="w-8 h-8" />, label: 'Elevasi', x: 60, y: 45 },
    { icon: <CloudRain className="w-8 h-8" />, label: 'Cuaca', x: 75, y: 25 },
    { icon: <Navigation className="w-8 h-8" />, label: 'Navigasi', x: 90, y: 15 },
  ];

  return (
    <div className="flex flex-col h-full w-full relative">
      <SlideHeader title={slide.title || ""} />
      
      <div className="flex-1 relative w-full h-full mt-12">
        {/* Animated route line */}
        <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
           <motion.path 
             d="M0,100 C10,95 15,85 20,80 C30,70 35,75 40,65 C50,45 55,55 60,45 C70,25 70,35 75,25 C85,5 85,25 90,15 L100,5"
             fill="none"
             stroke="rgba(255,255,255,0.1)"
             strokeWidth="0.5"
             strokeLinecap="round"
             strokeLinejoin="round"
             strokeDasharray="1 1"
           />
           <motion.path 
             d="M0,100 C10,95 15,85 20,80 C30,70 35,75 40,65 C50,45 55,55 60,45 C70,25 70,35 75,25 C85,5 85,25 90,15 L100,5"
             fill="none"
             stroke="var(--color-sunrise)"
             strokeWidth="0.8"
             strokeLinecap="round"
             strokeLinejoin="round"
             initial={{ pathLength: 0 }}
             animate={{ pathLength: step / 5 }}
             transition={{ duration: 0.5, ease: "easeInOut" }}
           />
        </svg>

        {/* Obstacles */}
        {obstacles.map((obs, i) => {
          const isVisible = step > i;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0, y: 20 }}
              animate={{ 
                opacity: isVisible ? 1 : 0, 
                scale: isVisible ? 1 : 0.8,
                y: isVisible ? 0 : 20
              }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="absolute flex flex-col items-center gap-4"
              style={{
                left: `${obs.x}%`,
                top: `${obs.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <div className="w-16 h-16 rounded-full bg-near-black border-2 border-sunrise text-sunrise flex items-center justify-center shadow-lg shadow-sunrise/20">
                {obs.icon}
              </div>
              <span className="text-2xl font-display font-bold text-warm-white bg-near-black/50 px-4 py-1 rounded backdrop-blur">
                {obs.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="text-stone text-sm text-center mt-8">
         {step < 5 ? "Tekan Kanan untuk lanjut rute" : "Lanjut ke slide berikutnya"}
      </div>
    </div>
  );
};
