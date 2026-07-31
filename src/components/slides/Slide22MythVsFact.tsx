import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';

export const Slide22MythVsFact = ({ slide }: { slide: SlideContent }) => {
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

  const items = [
    { myth: "Trail run harus jago lari.", fact: "Tidak. Banyak bagian justru dilakukan dengan power hiking." },
    { myth: "Harus langsung ikut ultra.", fact: "Banyak race memiliki kategori jarak pendek." },
    { myth: "Pace adalah segalanya.", fact: "Elevasi, effort, dan manajemen tenaga jauh lebih penting." }
  ];

  return (
    <div className="flex flex-col h-full w-full">
      <SlideHeader title={slide.title || ""} />
      
      <div className="flex-1 flex flex-col justify-center gap-12 mt-8 max-w-5xl mx-auto w-full">
         {items.map((item, i) => {
            const mythVisible = step >= i * 2;
            const factVisible = step >= i * 2 + 1;
            
            return (
              <div key={i} className="flex flex-col relative h-32 justify-center">
                 <AnimatePresence>
                    {mythVisible && !factVisible && (
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
                        className="absolute inset-0 flex items-center justify-center bg-stone/10 border border-stone/20 rounded-xl"
                      >
                         <h3 className="text-3xl font-display text-stone line-through decoration-sunrise decoration-4">
                           Myth: {item.myth}
                         </h3>
                      </motion.div>
                    )}
                 </AnimatePresence>
                 
                 <AnimatePresence>
                    {factVisible && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        className="absolute inset-0 flex items-center justify-center bg-moss/20 border border-moss rounded-xl"
                      >
                         <h3 className="text-3xl font-display font-bold text-warm-white">
                           <span className="text-moss">Fact:</span> {item.fact}
                         </h3>
                      </motion.div>
                    )}
                 </AnimatePresence>
              </div>
            )
         })}
      </div>

      <div className="text-stone text-sm text-center mt-auto">
         {step < 5 ? "Tekan Kanan untuk lanjut" : "Selesai"}
      </div>
    </div>
  );
};
