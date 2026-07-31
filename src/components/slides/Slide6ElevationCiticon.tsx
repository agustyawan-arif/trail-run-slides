import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import clsx from 'clsx';
import { BuildingStack } from '../ui/BuildingStack';

export const Slide6ElevationCiticon = ({ slide }: { slide: SlideContent }) => {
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

  const data = [
    { name: 'Semanggi Loop ×13', dist: '18 km', ele: '+194 m', multiplier: 1.3 },
    { name: 'Cisadon Trail', dist: '14.3 km', ele: '+623 m', multiplier: 4.2 },
    { name: 'Jayagiri Trail Run 27K', dist: '27.66 km', ele: '+1,349 m', multiplier: 9.0 },
    { name: 'Merbabu Sky Race 20K', dist: '25.25 km', ele: '+2,508 m', multiplier: 16.7 },
  ];

  return (
    <div className="flex flex-col h-full w-full relative">
      <SlideHeader title={slide.title || ""} subtitle={slide.subtitle} />
      
      <div className="flex-1 flex mt-4 items-end justify-between">
        {/* Table / List side */}
        <div className="w-1/2 flex flex-col gap-6 pb-12 relative z-0">
          {data.map((item, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: step >= i + 1 ? 1 : 0.2, x: step >= i + 1 ? 0 : -20 }}
               className={clsx(
                 "p-6 border rounded-xl flex items-center justify-between transition-colors duration-500",
                 step === i + 1 ? "bg-sunrise/10 border-sunrise text-sunrise" : "border-white/10 bg-white/5 text-warm-white"
               )}
             >
                <div>
                   <h4 className="font-display font-bold text-2xl">{item.name}</h4>
                   <div className="font-mono text-stone mt-2">{item.dist}</div>
                </div>
                <div className="text-4xl font-display font-bold text-right tracking-tight">
                   {item.ele}
                </div>
             </motion.div>
          ))}
        </div>

        {/* Visual stack side */}
        <div className="w-1/2 h-full flex flex-col justify-end pb-12 relative z-0">
           
           {/* Legend */}
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="absolute top-0 left-4 flex items-center gap-3 text-stone text-sm bg-near-black/50 backdrop-blur border border-white/10 px-5 py-3 rounded-full shadow-lg z-10"
           >
              <svg width="20" height="20" viewBox="0 0 40 40" fill="none">
                 <rect x="5" y="10" width="30" height="30" fill="var(--color-sunrise)" />
                 <rect x="10" y="5" width="20" height="5" fill="var(--color-sunrise)" />
              </svg>
              <span>= Menara Citicon <span className="text-white/30 ml-1">(±150 mdpl)</span></span>
           </motion.div>

           <div className="flex items-end justify-around w-full h-[500px]">
             {data.map((item, i) => (
                <BuildingStack key={i} count={item.multiplier} active={step >= i + 1} />
             ))}
           </div>
        </div>
      </div>
      
      {/* Final punchline cinematic overlay */}
      <AnimatePresence>
        {step === 5 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-near-black/85 backdrop-blur-md flex flex-col items-center justify-center rounded-3xl"
          >
            <motion.div 
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', bounce: 0.4, duration: 1 }}
              className="text-center"
            >
              <div className="text-3xl text-stone mb-6 font-sans uppercase tracking-widest">Itu Setara Dengan</div>
              <div className="text-[12rem] leading-none font-display font-bold text-sunrise tracking-tighter drop-shadow-[0_0_80px_rgba(242,140,82,0.4)]">
                17 KALI
              </div>
              <div className="text-4xl text-warm-white mt-8 font-sans font-light">
                naik tangga ke <span className="font-bold">rooftop Menara Citicon</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
