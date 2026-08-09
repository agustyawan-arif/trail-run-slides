import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SlideContent } from '@/data/slides';
import { StepDots } from '../ui/StepDots';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import { FullBleedPhoto } from '../ui/FullBleedPhoto';
import { Eye, Flame, Star, Target } from '@phosphor-icons/react';

export const Slide17MyFirstRace = ({ slide }: { slide: SlideContent }) => {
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

  const reasons = [
    {
      id: 1,
      label: "Panorama Terbuka Jalur Thekelan",
      Icon: Eye,
      color: "text-sky-300",
      dotColor: "bg-sky-400",
      glowColor: "shadow-sky-400/60",
    },
    {
      id: 2,
      label: "Tantangan Elevasi +2.290m",
      Icon: Flame,
      color: "text-sunrise",
      dotColor: "bg-sunrise",
      glowColor: "shadow-sunrise/60",
    },
    {
      id: 3,
      label: "Eksplorasi Rute Baru (Pernah via Selo)",
      Icon: Star,
      color: "text-amber-300",
      dotColor: "bg-amber-400",
      glowColor: "shadow-amber-400/60",
    },
    {
      id: 4,
      label: "Alasan Mulai Latihan Lari",
      Icon: Target,
      color: "text-emerald-300",
      dotColor: "bg-emerald-400",
      glowColor: "shadow-emerald-400/60",
    },
  ];

  return (
    <FullBleedPhoto alt="Merbabu Race" src="/assets/photos/race-day-01.jpg">
      <div className="absolute inset-0 flex items-stretch z-10">

        {/* Left: Headline anchored to bottom-left */}
        <div className="flex-1 flex flex-col justify-end p-8 md:p-16 lg:p-24 pb-20 pointer-events-none">
          <motion.h2
            className="text-5xl md:text-7xl font-display font-bold text-white leading-tight drop-shadow-lg max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Jadi... Saya Memilih<br />
            <span className="text-sunrise">Merbabu</span>
          </motion.h2>
        </div>

        {/* Right: Vertical strip of items */}
        <div className="flex items-center pr-8 md:pr-16 lg:pr-24">
          <div className="relative flex flex-col gap-0">
            {/* Vertical track line */}
            <div className="absolute left-3 top-4 bottom-4 w-px bg-white/10" />

            {reasons.map((r, i) => {
              const isVisible = step > i;
              const isCurrent = step === i + 1;

              return (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: isVisible ? 1 : 0.15, x: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex items-center gap-4 py-4 pl-0 pr-2"
                >
                  {/* Track dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                        isCurrent
                          ? `${r.dotColor} border-white shadow-lg ${r.glowColor}`
                          : isVisible
                          ? `${r.dotColor} border-transparent opacity-70`
                          : "bg-white/10 border-white/20"
                      }`}
                    >
                      {isVisible && (
                        <span className={r.color}>
                          <r.Icon size={12} weight="fill" />
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Label text */}
                  <div className="flex flex-col">
                    <span
                      className={`font-mono text-xs uppercase tracking-widest mb-0.5 transition-colors duration-300 ${
                        isVisible ? "text-white/40" : "text-white/10"
                      }`}
                    >
                      #{String(r.id).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-display font-semibold text-sm md:text-base leading-snug whitespace-nowrap transition-colors duration-300 ${
                        isCurrent
                          ? "text-white"
                          : isVisible
                          ? "text-warm-white/80"
                          : "text-white/15"
                      }`}
                    >
                      {r.label}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Step dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <StepDots current={step} total={4} />
      </div>
    </FullBleedPhoto>
  );
};
