import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideContent } from '@/data/slides';
import { StepDots } from '../ui/StepDots';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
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
    { label: "Sunrise", pos: { left: '18%', top: '22%' }, size: 'text-5xl md:text-6xl lg:text-7xl', color: 'text-white' },
    { label: "Alam", pos: { left: '72%', top: '18%' }, size: 'text-4xl md:text-5xl lg:text-6xl', color: 'text-warm-white' },
    { label: "Teman Baru", pos: { left: '15%', top: '58%' }, size: 'text-4xl md:text-5xl lg:text-6xl', color: 'text-warm-white' },
    { label: "Tantangan", pos: { left: '75%', top: '52%' }, size: 'text-4xl md:text-5xl lg:text-6xl', color: 'text-warm-white' },
    { label: "Cerita", pos: { left: '46%', top: '38%' }, size: 'text-5xl md:text-6xl lg:text-7xl', color: 'text-white' },
    { label: "Perjalanan", pos: { left: '52%', top: '78%' }, size: 'text-6xl md:text-7xl lg:text-8xl', color: 'text-sunrise font-extrabold' }
  ];

  return (
    <div className="absolute inset-0 w-full h-full bg-near-black overflow-hidden select-none">
      {/* Full-bleed Photo Background */}
      <motion.img
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        src="/assets/photos/sunrise.jpg"
        alt="Sunrise"
        className="w-full h-full object-cover opacity-85"
      />

      {/* Seamless Full-Screen Dark Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-near-black/90 via-near-black/25 to-near-black/35 pointer-events-none" />

      {/* Decorative Golden Path */}
      <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
        <motion.path 
          d="M0,100 Q20,80 40,90 T80,50 T100,0"
          fill="none"
          stroke="var(--color-sunrise)"
          strokeWidth="0.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, ease: "easeInOut" }}
        />
      </svg>

      {/* Content Container */}
      <div className="absolute inset-0 pointer-events-none">
        <AnimatePresence mode="wait">
          {/* Step 0: Question Title */}
          {step === 0 && (
            <motion.div 
              key="title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 flex items-center justify-center p-8 text-center"
            >
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold leading-[1.05] text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.9)] tracking-tight max-w-6xl">
                <AnimatedWords text={slide.title || "Naik Gunung Kok Lari?"} delay={0.2} />
              </h1>
            </motion.div>
          )}

          {/* Steps 1-6: Organic Scattered Words across screen */}
          {step > 0 && step < 7 && (
            <motion.div 
              key="answers"
              className="absolute inset-0 w-full h-full"
            >
              {answers.map((ans, i) => {
                const isVisible = step > i;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.85, y: 15 }}
                    animate={{ 
                      opacity: isVisible ? 1 : 0, 
                      scale: isVisible ? 1 : 0.85,
                      y: isVisible ? 0 : 15
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`absolute ${ans.size} font-display font-bold ${ans.color} tracking-tight drop-shadow-[0_6px_24px_rgba(0,0,0,0.95)] whitespace-nowrap`}
                    style={{ ...ans.pos, transform: 'translate(-50%, -50%)' }}
                  >
                    {ans.label}
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {/* Step 7: Closing Quote */}
          {step === 7 && (
            <motion.div 
              key="closing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 flex items-center justify-center p-8 text-center"
            >
              <div className="max-w-4xl">
                <p className="text-3xl md:text-5xl lg:text-6xl font-display font-bold leading-tight text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.95)] mb-8 tracking-tight">
                  "Kalau road running menguji kecepatan, trail running menguji kedewasaan kita dalam mengukur kemampuan diri sendiri."
                </p>
                <div className="w-20 h-1 bg-sunrise mx-auto rounded-full shadow-[0_0_15px_rgba(242,140,82,0.8)]" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Step Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <StepDots current={step} total={7} />
      </div>
    </div>
  );
};
