import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import clsx from 'clsx';
import { Mountains, SmileySad, CloudRain, PawPrint, HeartBreak } from '@phosphor-icons/react';

export const Slide2WhatComesToMind = ({ slide }: { slide: SlideContent }) => {
  const [step, setStep] = useState(0);
  const { isPresenting, isOverview } = usePresentation();

  // Allow presenter to step through the answers
  useEventListener('keydown', (e: KeyboardEvent) => {
    if (isOverview) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      if (step < 5) {
        e.stopPropagation(); // prevent next slide
        setStep(prev => prev + 1);
      }
    }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      if (step > 0) {
        e.stopPropagation(); // prevent prev slide
        setStep(prev => prev - 1);
      }
    }
  }, undefined, { capture: true });

  const answers = [
    { icon: <Mountains weight="duotone" size={48} />, text: 'Gunung' },
    { icon: <SmileySad weight="duotone" size={48} />, text: 'Capek' },
    { icon: <CloudRain weight="duotone" size={48} />, text: 'Hujan' },
    { icon: <PawPrint weight="duotone" size={48} />, text: 'Binatang buas' },
    { icon: <HeartBreak weight="duotone" size={48} />, text: 'Orang sakit hati', highlight: true }
  ];

  return (
    <div className="flex flex-col h-full w-full">
      <SlideHeader title={slide.title || ""} />
      
      <div className="flex-1 flex flex-wrap content-center justify-center gap-6 md:gap-8 max-w-5xl mx-auto mt-12">
        {answers.map((answer, i) => {
          const isVisible = step > i;
          
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ 
                opacity: isVisible ? 1 : 0, 
                scale: isVisible ? 1 : 0.9,
                y: isVisible ? 0 : 20,
              }}
              transition={{ 
                type: 'spring', 
                damping: 15, 
                stiffness: 150,
                delay: answer.highlight ? 0.4 : 0 
              }}
              className={clsx(
                "flex items-center gap-4 px-6 md:px-10 py-4 md:py-6 rounded-full border shadow-2xl transition-colors",
                answer.highlight 
                  ? "bg-sunrise/10 text-sunrise border-sunrise/50 shadow-[0_0_40px_rgba(242,140,82,0.15)]" 
                  : "bg-near-black text-warm-white border-white/10 shadow-black/50"
              )}
            >
              <span className="flex items-center justify-center text-current">
                {answer.icon}
              </span>
              <span className="text-2xl md:text-4xl font-display font-bold">
                {answer.text}
              </span>
            </motion.div>
          );
        })}
      </div>
      <div className="text-stone text-sm text-center mt-8">
         {step < 5 ? "Tekan Kanan untuk melihat jawaban" : "Lanjut ke slide berikutnya"}
      </div>
    </div>
  );
};
