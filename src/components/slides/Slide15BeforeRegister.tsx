import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';

export const Slide15BeforeRegister = ({ slide }: { slide: SlideContent }) => {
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

  const criteria = [
    { label: "Distance", desc: "Jarak total", x: 10, y: 20 },
    { label: "Elevation Gain", desc: "Total tanjakan", x: 60, y: 15 },
    { label: "COT", desc: "Batas waktu", x: 75, y: 40 },
    { label: "Mandatory Gear", desc: "Alat wajib", x: 70, y: 70 },
    { label: "Terrain", desc: "Jenis medan", x: 30, y: 80 },
    { label: "Cuaca", desc: "Kondisi", x: 5, y: 60 },
    { label: "Lokasi", desc: "Akses", x: -5, y: 40 },
  ];

  return (
    <div className="flex flex-col h-full w-full relative">
      <SlideHeader title={slide.title || ""} />
      
      <div className="flex-1 flex items-center justify-center relative mt-12">
         {/* Center Poster Placeholder */}
         <div className="w-80 h-[500px] bg-forest/30 border-2 border-dashed border-white/20 rounded flex items-center justify-center relative z-10">
            <div className="text-stone text-center font-mono text-sm opacity-50">
               RACE<br/>POSTER<br/>PLACEHOLDER
            </div>
         </div>

         {/* Annotations */}
         {criteria.map((item, i) => {
            const isVisible = step >= i + 1;
            return (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, scale: 0.8 }}
                 animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
                 className="absolute flex items-center gap-4"
                 style={{ 
                   left: `calc(50% + ${item.x}%)`, 
                   top: `${item.y}%`,
                   transform: 'translate(-50%, -50%)'
                 }}
               >
                  <div className="bg-near-black/80 backdrop-blur border border-sky/30 p-4 rounded-xl shadow-xl w-48 relative">
                     {/* Connecting line */}
                     <div className="absolute top-1/2 -left-12 w-12 h-px bg-sky/30 hidden md:block" />
                     
                     <h4 className="font-display font-bold text-sky text-xl">{item.label}</h4>
                     <p className="text-sm text-stone mt-1 font-sans">{item.desc}</p>
                  </div>
               </motion.div>
            );
         })}
         
         <AnimatePresence>
            {step === 7 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-sunrise text-near-black font-bold px-6 py-3 rounded-full text-xl shadow-2xl"
              >
                 Jarak saja tidak cukup.
              </motion.div>
            )}
         </AnimatePresence>
      </div>

      <div className="text-stone text-sm text-center mt-auto">
         {step < 7 ? "Tekan Kanan untuk melihat kriteria" : "Lanjut ke slide berikutnya"}
      </div>
    </div>
  );
};
