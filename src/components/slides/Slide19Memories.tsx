import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideContent } from '@/data/slides';
import { StepDots } from '../ui/StepDots';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';

export const Slide19Memories = ({ slide }: { slide: SlideContent }) => {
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

  const moments = [
    { 
      label: "Panorama Alam & Ketinggian", 
      photo: "/assets/photos/memory-1.jpg", 
      photoPos: "object-center",
      span: "col-span-2 row-span-1" 
    },
    { 
      label: "\"Dikit Lagi Mas!\" & Solidaritas", 
      photo: "/assets/photos/memory-3.jpg", 
      photoPos: "object-[center_25%]",
      span: "col-span-2 row-span-1" 
    },
    { 
      label: "Penyelamat di Water Station", 
      photo: "/assets/photos/memory-2.jpg", 
      photoPos: "object-center",
      span: "col-span-2 row-span-1" 
    },
    { 
      label: "Berdamai dengan Diri Sendiri", 
      photo: "/assets/photos/memory-4.jpg", 
      photoPos: "object-[center_35%]",
      span: "col-span-3 row-span-1" 
    },
    { 
      label: "Rasa Syukur di Garis Finis", 
      photo: "/assets/photos/memory-5.jpg", 
      photoPos: "object-[center_20%]",
      span: "col-span-3 row-span-1" 
    },
  ];

  return (
    <div className="absolute inset-0 bg-near-black flex flex-col p-8 md:p-12 lg:p-16 overflow-hidden">
      
      <AnimatePresence mode="wait">
        {step === 0 ? (
           <motion.div
             key="opening"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0, scale: 1.1 }}
             transition={{ duration: 1 }}
             className="flex-1 flex items-center justify-center"
           >
             <h2 className="text-6xl md:text-8xl font-display font-bold text-white tracking-tight">
               Bukan medal. Tapi...
             </h2>
           </motion.div>
        ) : (
           <motion.div
             key="grid"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 1 }}
             className="flex-1 grid grid-cols-6 grid-rows-2 gap-4 my-auto h-full max-h-[82vh]"
           >
              {moments.map((moment, i) => {
                 const isVisible = step > i;
                 return (
                   <motion.div
                     key={i}
                     initial={{ opacity: 0, scale: 0.95 }}
                     animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.95 }}
                     transition={{ duration: 0.7, ease: "easeOut" }}
                     className={`bg-forest/40 rounded-2xl border border-white/15 relative overflow-hidden flex items-end p-6 group ${moment.span}`}
                   >
                      {/* Photo Background */}
                      {moment.photo && (
                        <img 
                          src={moment.photo} 
                          alt={moment.label}
                          className={`absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 pointer-events-none ${moment.photoPos}`}
                        />
                      )}
                      
                      {/* Dark Gradient Overlay for Readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-near-black/95 via-near-black/40 to-transparent" />
                      
                      <h3 className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-warm-white relative z-10 drop-shadow-lg leading-snug">
                        {moment.label}
                      </h3>
                   </motion.div>
                 );
              })}
           </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <StepDots current={step} total={5} />
      </div>
    </div>
  );
};
