import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { StepDots } from '../ui/StepDots';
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
    "Mulai rutin lari",
    "Strength training",
    "Latihan tanjakan",
    "Coba lari di trail",
    "Trail run!"
  ];

  return (
    <div className="flex flex-col h-full w-full">
      <SlideHeader title={slide.title || ""} />
      
      <div className="flex-1 relative flex items-center pt-24 px-12">
        {/* Wavy mountain trail — viewBox 0-100 maps 1:1 to CSS % */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Background dashed trail */}
          <path 
            d="M 5,50 C 12,50 18,20 25,20 C 32,20 38,70 45,70 C 52,70 58,25 65,25 C 72,25 78,60 85,60 C 90,60 95,50 98,50"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="0.5"
            strokeDasharray="1 1"
          />
          {/* Animated sunrise progress line */}
          <motion.path 
            d="M 5,50 C 12,50 18,20 25,20 C 32,20 38,70 45,70 C 52,70 58,25 65,25 C 72,25 78,60 85,60 C 90,60 95,50 98,50"
            fill="none"
            stroke="var(--color-sunrise)"
            strokeWidth="0.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: step / 5 }}
            transition={{ duration: 0.5 }}
          />
        </svg>

        {/* Dots at exact curve positions — same 0-100 coordinates */}
        {points.map((pt, i) => {
          const isVisible = step >= i + 1;
          const positions = [
            { x: 5,  y: 50 },  // start
            { x: 25, y: 20 },  // first peak
            { x: 45, y: 70 },  // valley
            { x: 65, y: 25 },  // second peak
            { x: 85, y: 60 },  // end dip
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
              <span className="whitespace-nowrap text-xl font-bold font-display text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                {pt}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-auto">
        <StepDots current={step} total={5} />
      </div>
    </div>
  );
};
