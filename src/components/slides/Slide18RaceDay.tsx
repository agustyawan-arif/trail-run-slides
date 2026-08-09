import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { StepDots } from '../ui/StepDots';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import { 
  Ticket, 
  Alarm, 
  Flag, 
  UsersThree, 
  Timer, 
  Mountains, 
  Trophy, 
  ArrowsOut, 
  X,
  Clock,
  Sparkle
} from '@phosphor-icons/react';
import clsx from 'clsx';

export const Slide18RaceDay = ({ slide }: { slide: SlideContent }) => {
  const [step, setStep] = useState(0);
  const [activeLightbox, setActiveLightbox] = useState<string | null>(null);
  const { isOverview } = usePresentation();

  useEventListener('keydown', (e: KeyboardEvent) => {
    if (isOverview || activeLightbox) return;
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
    if (e.key === 'Escape' && activeLightbox) {
      setActiveLightbox(null);
    }
  }, undefined, { capture: true });

  const stages = [
    {
      id: 1,
      title: "Race Pack Collection",
      time: "H-1 | 15:00 WIB",
      location: "Race Village",
      desc: "Pengambilan BIB, wristband, & pemeriksaan barang wajib (mandatory gear check).",
      icon: Ticket,
      photo: "/assets/photos/rpc.jpeg",
      color: "text-amber-400",
      borderColor: "border-amber-400",
      bgColor: "bg-amber-400/10",
      x: 7,
      y: 62,
      cardAlign: "top"
    },
    {
      id: 2,
      title: "Bangun & Persiapan",
      time: "03:00 WIB",
      location: "Basecamp / Homestay",
      desc: "Bangun subuh, sarapan karbohidrat, pasang BIB, & persiapkan headlamp.",
      icon: Alarm,
      photo: "/assets/photos/sarapan.jpeg",
      color: "text-sky-400",
      borderColor: "border-sky-400",
      bgColor: "bg-sky-400/10",
      x: 21,
      y: 66,
      cardAlign: "bottom"
    },
    {
      id: 3,
      title: "Start Line",
      time: "05:00 WIB",
      location: "Gate Start",
      desc: "Euforia flag-off di remang pagi, ketegangan awal, & ritme lari pertama.",
      icon: Flag,
      color: "text-sunrise",
      borderColor: "border-sunrise",
      bgColor: "bg-sunrise/10",
      photo: "/assets/photos/start.jpeg",
      x: 35,
      y: 54,
      cardAlign: "top"
    },
    {
      id: 4,
      title: "Antri Macet-macetan",
      time: "06:30 WIB",
      location: "Single Track Tanjakan",
      desc: "Trafik melambat & antrean merayap saat memasuki jalur tanjakan sempit.",
      icon: UsersThree,
      color: "text-red-400",
      borderColor: "border-red-400",
      bgColor: "bg-red-400/10",
      photo: "/assets/photos/antri.jpeg",
      x: 49,
      y: 38,
      cardAlign: "bottom"
    },
    {
      id: 5,
      title: "Cut Off Point (COP)",
      time: "09:15 WIB",
      location: "Pos Pemancar",
      desc: "Duduk istirahat sejenak, fueling, & menyusun strategi push ke puncak lalu turun ke finish line.",
      icon: Timer,
      color: "text-purple-400",
      borderColor: "border-purple-400",
      bgColor: "bg-purple-400/10",
      photo: "",
      x: 63,
      y: 46,
      cardAlign: "top"
    },
    {
      id: 6,
      title: "Summit (Puncak)",
      time: "11:45 WIB",
      location: "Puncak Gunung Merbabu",
      desc: "Titik puncak tertinggi! Perjuangan terbayar dengan pemandangan lautan awan.",
      icon: Mountains,
      color: "text-emerald-400",
      borderColor: "border-emerald-400",
      bgColor: "bg-emerald-400/10",
      photo: "/assets/photos/summit.jpeg",
      x: 77,
      y: 18,
      cardAlign: "bottom"
    },
    {
      id: 7,
      title: "Finish Line",
      time: "15:00 WIB",
      location: "Garis Finis",
      desc: "Kebebasan & emosi melintasi finish gantry! Pengalungan medali finisher.",
      icon: Trophy,
      color: "text-amber-300",
      borderColor: "border-amber-300",
      bgColor: "bg-amber-300/10",
      photo: "/assets/photos/finish.jpeg",
      x: 93,
      y: 58,
      cardAlign: "top"
    }
  ];

  const currentStage = step > 0 ? stages[step - 1] : null;

  return (
    <div className="flex flex-col h-full w-full relative">
      <SlideHeader 
        title={slide.title || "Race Day"} 
        subtitle="Momen dari Race Pack Collection hingga Finish Line" 
      />

      {/* Main Interactive Stage Stage */}
      <div className="flex-1 relative flex items-center justify-center mt-4 w-full max-w-7xl mx-auto overflow-visible">
        
        {/* Mountain Path Trail Line SVG */}
        <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
          {/* Base Background Path Line */}
          <path 
            d="M 7,62 C 14,64 16,66 21,66 C 28,66 30,58 35,54 C 42,50 44,38 49,38 C 56,38 58,46 63,46 C 70,46 72,20 77,18 C 84,16 88,52 93,58"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="0.5"
            strokeDasharray="2 2"
            strokeLinecap="round"
          />
          {/* Animated Active Sunrise Path Line */}
          <motion.path 
            d="M 7,62 C 14,64 16,66 21,66 C 28,66 30,58 35,54 C 42,50 44,38 49,38 C 56,38 58,46 63,46 C 70,46 72,20 77,18 C 84,16 88,52 93,58"
            fill="none"
            stroke="var(--color-sunrise)"
            strokeWidth="1"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: step === 0 ? 0 : (step - 1) / 6 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </svg>

        {/* 7 Stage Nodes along the path */}
        {stages.map((stage, i) => {
          const isActive = step >= i + 1;
          const isCurrent = step === i + 1;
          const StageIcon = stage.icon;

          return (
            <motion.div
              key={stage.id}
              onClick={() => setStep(i + 1)}
              className="absolute flex flex-col items-center cursor-pointer z-20 -translate-x-1/2 -translate-y-1/2 group"
              style={{ left: `${stage.x}%`, top: `${stage.y}%` }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: isCurrent ? 1.25 : isActive ? 1 : 0.85, 
                opacity: isActive ? 1 : 0.45 
              }}
              transition={{ duration: 0.3 }}
            >
              {/* Pulsing Outer Ring when Active */}
              {isCurrent && (
                <motion.span 
                  initial={{ scale: 0.8, opacity: 0.8 }}
                  animate={{ scale: 1.8, opacity: 0 }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="absolute inset-0 rounded-full border-2 border-sunrise pointer-events-none"
                />
              )}

              {/* Node Icon Circle */}
              <div 
                className={clsx(
                  "w-11 h-11 rounded-full border-2 flex items-center justify-center backdrop-blur-md shadow-xl transition-all duration-300",
                  isCurrent 
                    ? `bg-near-black ${stage.borderColor} ${stage.color} shadow-[0_0_25px_rgba(242,140,82,0.6)] ring-4 ring-sunrise/30` 
                    : isActive 
                    ? "bg-near-black/90 border-white/40 text-white group-hover:border-sunrise" 
                    : "bg-near-black/50 border-white/10 text-stone group-hover:border-white/30"
                )}
              >
                <StageIcon size={20} weight={isCurrent ? "fill" : "bold"} />
              </div>

              {/* Node Label Below */}
              <div 
                className={clsx(
                  "mt-2 px-2.5 py-0.5 rounded-full text-[11px] font-mono whitespace-nowrap border transition-all duration-300 shadow-md",
                  isCurrent 
                    ? "bg-sunrise text-near-black font-bold border-sunrise shadow-sunrise/30" 
                    : isActive 
                    ? "bg-near-black/80 text-warm-white border-white/20" 
                    : "bg-near-black/40 text-stone border-white/5 opacity-60"
                )}
              >
                {stage.title}
              </div>
            </motion.div>
          );
        })}

        {/* Floating Focused Stage Story Card (Shown for current active step) */}
        <AnimatePresence mode="wait">
          {currentStage ? (
            <motion.div
              key={currentStage.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.95 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 bg-near-black/95 border-2 border-sunrise/60 p-5 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] backdrop-blur-2xl max-w-xl w-full flex items-center gap-5"
            >
              {/* Stage Photo Box */}
              {currentStage.photo ? (
                <div 
                  onClick={() => setActiveLightbox(currentStage.photo)}
                  className="group relative w-36 h-28 rounded-2xl overflow-hidden border border-white/20 flex-shrink-0 cursor-pointer bg-black/60 shadow-inner"
                >
                  <img 
                    src={currentStage.photo} 
                    alt={currentStage.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors" />
                  <div className="absolute bottom-2 right-2 p-1 rounded-full bg-black/70 text-white text-xs opacity-80 group-hover:opacity-100">
                    <ArrowsOut size={12} />
                  </div>
                </div>
              ) : (
                <div className={`relative w-36 h-28 rounded-2xl overflow-hidden border border-white/10 flex-shrink-0 ${currentStage.bgColor} flex items-center justify-center`}>
                  <currentStage.icon size={40} weight="duotone" className={`${currentStage.color} opacity-40`} />
                  <span className="absolute bottom-2 text-[9px] font-mono text-stone">No foto</span>
                </div>
              )}

              {/* Stage Text Information */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sunrise/15 border border-sunrise/30 text-sunrise font-mono text-xs font-bold">
                    <Clock size={13} weight="bold" />
                    <span>{currentStage.time}</span>
                  </div>
                  <span className="text-stone text-[11px] font-mono">
                    Tahap {step} dari 7
                  </span>
                </div>

                <h3 className="text-xl font-display font-bold text-white tracking-wide truncate">
                  {currentStage.title}
                </h3>
                
                <p className="text-xs text-stone font-mono mb-1 text-sky-400">
                  📍 {currentStage.location}
                </p>

                <p className="text-xs text-warm-white/90 font-sans leading-relaxed">
                  {currentStage.desc}
                </p>
              </div>
            </motion.div>
          ) : (
            /* Intro Card when step is 0 */
            <motion.div
              key="intro-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 bg-near-black/90 border border-white/20 px-8 py-4 rounded-2xl shadow-2xl backdrop-blur-xl flex items-center gap-4 max-w-xl text-center"
            >
              <div className="w-10 h-10 rounded-xl bg-sunrise/10 border border-sunrise/30 flex items-center justify-center text-sunrise flex-shrink-0">
                <Flag size={22} weight="bold" />
              </div>
              <div className="text-left">
                <h4 className="text-base font-display font-bold text-white">
                  Perjalanan Hari Pertandingan (Race Day)
                </h4>
                <p className="text-xs text-stone">
                  Tekan panah kanan (➔) untuk menyusuri 7 momen penting dari H-1 hingga Finish Line.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Lightbox Modal Zoom */}
      <AnimatePresence>
        {activeLightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLightbox(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl flex flex-col items-center bg-near-black"
            >
              <button 
                onClick={() => setActiveLightbox(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 border border-white/30 text-white hover:text-sunrise transition-colors"
              >
                <X size={24} />
              </button>

              <img 
                src={activeLightbox} 
                alt="Race Day Photo Zoom" 
                className="max-h-[85vh] w-auto object-contain rounded-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Step Progress */}
      <div className="mt-auto pt-2">
        <StepDots current={step} total={7} />
      </div>
    </div>
  );
};

