import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';

export const Slide3Comparison = ({ slide }: { slide: SlideContent }) => {
  const [step, setStep] = useState(0);
  const { isOverview } = usePresentation();

  useEventListener('keydown', (e: KeyboardEvent) => {
    if (isOverview) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      if (step < 3) {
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

  const words = [
    { road: "ASPAL", trail: "TANAH" },
    { road: "KOTA", trail: "GUNUNG" },
    { road: "FLAT", trail: "ELEVASI" },
    { road: "PACE", trail: "EFFORT" },
  ];

  return (
    <div className="absolute inset-0 w-full h-full p-8 md:p-16 lg:p-24 flex flex-col justify-center overflow-hidden">
      {/* Video Background — Fades in on Trail Running (step >= 1), True Full Bleed */}
      <AnimatePresence>
        {step >= 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              src="/assets/videos/trail-running.mp4"
              className="w-full h-full object-cover opacity-50 scale-105"
            />
            {/* Gradient overlay for contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-near-black via-near-black/50 to-near-black/70" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Slide Content Container */}
      <div className="w-full h-full max-w-7xl mx-auto relative flex flex-col z-10 pointer-events-none">
        <SlideHeader title={slide.title || ""} />

        <div className="flex-1 flex flex-col items-center justify-center relative mt-8 z-0">
          
          {/* Category Title */}
          <div className="h-8 relative flex justify-center items-center w-full mb-12">
            <AnimatePresence mode="wait">
               {step === 0 ? (
                  <motion.div 
                    key="road"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute text-sky tracking-[0.3em] font-mono text-sm uppercase"
                  >
                    Road Running
                  </motion.div>
               ) : (
                  <motion.div 
                    key="trail"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute text-moss tracking-[0.3em] font-mono text-sm uppercase"
                  >
                    Trail Running
                  </motion.div>
               )}
            </AnimatePresence>
          </div>

          {/* Morphing Words */}
          <div className="flex flex-col gap-6 text-center w-full">
            {words.map((w, i) => (
              <div key={i} className="h-16 md:h-24 relative flex justify-center items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  {step === 0 ? (
                    <motion.span
                      key="road"
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -50, opacity: 0 }}
                      transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                      className="absolute text-6xl md:text-8xl font-display font-bold text-sky/80 uppercase tracking-tight"
                    >
                      {w.road}
                    </motion.span>
                  ) : (
                    <motion.span
                      key="trail"
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -50, opacity: 0 }}
                      transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                      className="absolute text-6xl md:text-8xl font-display font-bold text-moss uppercase tracking-tight"
                    >
                      {w.trail}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Animated Line */}
          <div className="h-32 w-full mt-12 relative flex justify-center">
            <svg className="w-full h-full max-w-4xl" preserveAspectRatio="none" viewBox="0 0 200 60">
              <motion.path 
                initial={false}
                animate={{
                  d: step === 0 
                    ? "M0,55 L20,55 L45,55 L70,55 L95,55 L120,55 L150,55 L180,55 L200,55" 
                    : "M0,60 L20,55 L45,20 L70,40 L95,15 L120,45 L150,5 L180,50 L200,60",
                  stroke: step === 0 ? "var(--color-sky)" : "var(--color-moss)",
                  strokeWidth: step === 0 ? 1 : 2,
                  pathLength: 1
                }}
                fill="none"
                strokeLinejoin="round"
                transition={{ duration: 1.5, type: 'spring', bounce: 0.2 }}
              />
            </svg>
          </div>

        </div>

        <div className="text-stone text-sm text-center mt-8 z-20 relative">
           {step < 3 ? "Tekan Kanan untuk lanjut" : "Lanjut ke slide berikutnya"}
        </div>
      </div>

      {/* Punchline Overlay — Direct child of root container for 100% true full screen blur */}
      <AnimatePresence>
        {step >= 2 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 w-full h-full bg-near-black/90 backdrop-blur-md flex flex-col items-center justify-center p-8 z-30 pointer-events-auto"
          >
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-sans leading-relaxed text-center max-w-3xl text-warm-white"
            >
              Kalau road run lawannya jarak,<br/>
              lawan trail run adalah...
            </motion.p>
            
            <AnimatePresence>
              {step >= 3 && (
                <motion.p 
                  initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  transition={{ type: "spring", bounce: 0.5, duration: 1 }}
                  className="text-7xl md:text-[9rem] font-display font-bold text-sunrise mt-12 uppercase tracking-tighter drop-shadow-[0_0_60px_rgba(242,140,82,0.4)]"
                >
                  Gravitasi
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
