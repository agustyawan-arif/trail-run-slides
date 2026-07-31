import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import { ElevationProfileChart } from '../ui/ElevationProfileChart';

export const Slide7RouteShape = ({ slide }: { slide: SlideContent }) => {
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

  return (
    <div className="flex flex-col h-full w-full">
      <SlideHeader title={slide.title || ""} subtitle={slide.subtitle} />
      
      <div className="flex-1 mt-8 mb-16 relative">
         <ElevationProfileChart step={step} />
      </div>

      {step === 5 && (
         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-near-black border border-white/20 p-6 rounded-2xl shadow-2xl text-center"
         >
            <p className="text-3xl font-display text-sunrise tracking-tight">
              Dan ini baru elevasinya…<br/>kita belum ngomongin batunya.
            </p>
         </motion.div>
      )}

      <div className="text-stone text-sm text-center mt-auto">
         {step < 5 ? "Tekan Kanan untuk melihat rute" : "Lanjut ke slide berikutnya"}
      </div>
    </div>
  );
};
