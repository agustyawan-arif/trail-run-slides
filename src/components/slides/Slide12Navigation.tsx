import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';

export const Slide12Navigation = ({ slide }: { slide: SlideContent }) => {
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

  const methods = [
    { label: "Ribbon / Marking", color: "bg-sunrise" },
    { label: "GPX (Watch/Phone)", color: "bg-sky" },
    { label: "Marshal", color: "bg-moss" },
  ];

  return (
    <div className="flex flex-col h-full w-full">
      <SlideHeader title={slide.title || ""} />
      
      <div className="flex-1 flex mt-8">
        <div className="w-1/3 flex flex-col justify-center gap-8 border-r border-white/10 pr-12">
           {methods.map((method, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: step >= i + 1 ? 1 : 0.3, x: step >= i + 1 ? 0 : -20 }}
               className="flex items-center gap-4 text-2xl font-display font-bold text-warm-white"
             >
               <div className={`w-4 h-4 rounded-full ${method.color}`} />
               {method.label}
             </motion.div>
           ))}
        </div>

        <div className="w-2/3 relative flex items-center justify-center overflow-hidden">
           {/* Base Trail Line */}
           <motion.div 
             className="absolute w-full h-2 bg-stone/20 rounded-full"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
           />
           
           {/* Animated Nav Line that goes off course */}
           <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
             <motion.path
                d="M 0 50 L 40 50 C 45 50, 50 45, 55 35 L 70 5"
                fill="none"
                stroke="var(--color-sunrise)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="2 4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: step === 4 ? 1 : 0 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
             />
           </svg>

           <AnimatePresence>
             {step === 4 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.5, type: "spring" }}
                  className="absolute top-1/4 right-1/4 bg-near-black border border-sunrise p-6 rounded-2xl text-center shadow-2xl max-w-sm"
                >
                   <p className="text-xl text-stone mb-4">Kalau lama nggak lihat marking, kemungkinan besar...</p>
                   <p className="text-4xl font-display font-bold text-sunrise uppercase">Salah Jalan</p>
                </motion.div>
             )}
           </AnimatePresence>
        </div>
      </div>
      
      <div className="text-stone text-sm text-center mt-auto">
         {step < 4 ? "Tekan Kanan untuk melihat metode navigasi" : "Lanjut ke slide berikutnya"}
      </div>
    </div>
  );
};
