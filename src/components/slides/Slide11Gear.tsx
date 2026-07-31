import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import { FullBleedPhoto } from '../ui/FullBleedPhoto';
import { SlideHeader } from '../ui/SlideHeader';

export const Slide11Gear = ({ slide }: { slide: SlideContent }) => {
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

  const gear = [
    { label: "Trail shoes", x: 20, y: 30, direction: "top-left" },
    { label: "Vest", x: 50, y: 20, direction: "top" },
    { label: "Soft flask", x: 30, y: 60, direction: "bottom-left" },
    { label: "Rain jacket", x: 70, y: 40, direction: "top-right" },
    { label: "Nutrition", x: 60, y: 70, direction: "bottom-right" },
    { label: "HP", x: 80, y: 80, direction: "right" }
  ];

  return (
    <FullBleedPhoto alt="Trail Gear Flatlay" src="/assets/photos/trail-gear-flatlay.jpg">
      <div className="absolute inset-0 p-8 md:p-16 lg:p-24 flex flex-col justify-between max-w-7xl mx-auto pointer-events-none">
        <SlideHeader title={slide.title || ""} />
        
        <div className="flex-1 relative">
          {gear.map((item, i) => {
             const isVisible = step > i;
             return (
               <motion.div
                 key={i}
                 initial={{ opacity: 0 }}
                 animate={{ opacity: isVisible ? 1 : 0 }}
                 className="absolute"
                 style={{ left: `${item.x}%`, top: `${item.y}%` }}
               >
                 {/* Hotspot */}
                 <motion.div 
                   initial={{ scale: 0 }}
                   animate={{ scale: isVisible ? 1 : 0 }}
                   transition={{ type: "spring", delay: 0.2 }}
                   className="w-4 h-4 rounded-full bg-sunrise border-2 border-near-black absolute -translate-x-1/2 -translate-y-1/2"
                 />
                 {/* Label Container */}
                 <motion.div
                   initial={{ opacity: 0, x: item.direction.includes('left') ? 20 : item.direction.includes('right') ? -20 : 0, y: item.direction.includes('top') ? 20 : item.direction.includes('bottom') ? -20 : 0 }}
                   animate={{ opacity: isVisible ? 1 : 0, x: 0, y: 0 }}
                   transition={{ delay: 0.4 }}
                   className="absolute bg-near-black/70 backdrop-blur border border-white/20 px-4 py-2 rounded shadow-xl whitespace-nowrap text-xl font-bold font-display"
                   style={{
                     ...(item.direction.includes('left') ? { right: '20px' } : { left: '20px' }),
                     ...(item.direction.includes('top') ? { bottom: '20px' } : { top: '20px' }),
                   }}
                 >
                    {item.label}
                 </motion.div>
               </motion.div>
             );
          })}
        </div>
        
        <div className="text-stone text-sm text-center mt-auto">
           {step < 6 ? "Tekan Kanan untuk melihat gear" : "Lanjut ke slide berikutnya"}
        </div>
      </div>
    </FullBleedPhoto>
  );
};
