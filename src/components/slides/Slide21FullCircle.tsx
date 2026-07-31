import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import { FullBleedPhoto } from '../ui/FullBleedPhoto';
import { AnimatedWords } from '../ui/AnimatedWords';

export const Slide21FullCircle = ({ slide }: { slide: SlideContent }) => {
  const [step, setStep] = useState(0);
  const { isOverview } = usePresentation();

  useEventListener('keydown', (e: KeyboardEvent) => {
    if (isOverview) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      if (step < 7) {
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

  const answers = [
    { label: "Sunrise", pos: { left: '30%', top: '30%' } },
    { label: "Alam", pos: { left: '70%', top: '20%' } },
    { label: "Teman baru", pos: { left: '20%', top: '60%' } },
    { label: "Tantangan", pos: { left: '80%', top: '70%' } },
    { label: "Cerita", pos: { left: '50%', top: '40%' } },
    { label: "Perjalanan", pos: { left: '60%', top: '80%' } }
  ];

  return (
    <FullBleedPhoto alt="Sunrise" src="/assets/photos/sunrise.jpg">
      <div className="absolute inset-0 flex flex-col items-center justify-center p-16 overflow-hidden">
        
        {/* Animated elevation line transforming to a complete route */}
        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
           <motion.path 
             d="M0,100 Q20,80 40,90 T80,50 T100,0"
             fill="none"
             stroke="var(--color-sunrise)"
             strokeWidth="0.5"
             initial={{ pathLength: 0 }}
             animate={{ pathLength: 1 }}
             transition={{ duration: 4, ease: "easeInOut" }}
           />
        </svg>

        <AnimatePresence mode="wait">
           {step === 0 && (
             <motion.div 
               key="title"
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, scale: 1.1 }}
               transition={{ duration: 1 }}
               className="text-center"
             >
                <h1 className="text-6xl md:text-8xl font-display font-bold leading-[1.1] text-warm-white">
                  <AnimatedWords text={slide.title || ""} delay={0.2} />
                </h1>
             </motion.div>
           )}

           {step > 0 && step < 7 && (
             <motion.div 
               key="answers"
               className="absolute inset-0"
             >
                {answers.map((ans, i) => {
                   const isVisible = step > i;
                   return (
                     <motion.div
                       key={i}
                       initial={{ opacity: 0, scale: 0.8 }}
                       animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
                       transition={{ duration: 1 }}
                       className="absolute text-4xl font-display font-bold text-warm-white bg-near-black/20 px-6 py-2 rounded-xl backdrop-blur-sm border border-white/10"
                       style={{ ...ans.pos, transform: 'translate(-50%, -50%)' }}
                     >
                       {ans.label}
                     </motion.div>
                   )
                })}
             </motion.div>
           )}

           {step === 7 && (
             <motion.div 
               key="closing"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 2 }}
               className="max-w-4xl text-center bg-near-black/60 p-12 rounded-3xl backdrop-blur-md border border-white/10"
             >
                <p className="text-3xl md:text-5xl font-sans leading-relaxed text-warm-white mb-8">
                  "Kalau road running mengajarkan kita mengejar kecepatan, trail running mengajarkan kita menghargai perjalanan."
                </p>
                <div className="w-16 h-1 bg-sunrise mx-auto rounded-full" />
             </motion.div>
           )}
        </AnimatePresence>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-stone text-sm text-center">
         {step < 7 ? "Tekan Kanan untuk melihat jawaban" : "Selesai"}
      </div>
    </FullBleedPhoto>
  );
};
