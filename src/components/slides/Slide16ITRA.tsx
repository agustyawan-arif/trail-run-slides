import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import { FileText, MapTrifold, Cursor } from '@phosphor-icons/react';

export const Slide16ITRA = ({ slide }: { slide: SlideContent }) => {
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

  const highlights = [
    {
      id: 1,
      image: "/assets/images/itra-race-page.png",
      urlHash: "#details",
      title: "ITRA Points",
      tag: "Poin Kualifikasi Internasional",
      value: "2 Points",
      desc: "Poin resmi terakreditasi ITRA untuk kualifikasi pendaftaran race internasional (seperti UTMB).",
      pinX: 44.6,
      pinY: 68.5,
      cardStyle: { left: "-4%", top: "14%" },
      cardAnchorX: 20,
      cardAnchorY: 28,
    },
    {
      id: 2,
      image: "/assets/images/itra-race-page.png",
      urlHash: "#details",
      title: "Mountain Level",
      tag: "Tingkat Kecuraman Gunung",
      value: "Level 12 / 12",
      desc: "Skala 1-12 yang mengukur seberapa curam & teknikal rute gunung. Level 12 menandakan tanjakan sangat ekstrem.",
      pinX: 59.8,
      pinY: 68.5,
      cardStyle: { right: "-4%", top: "14%" },
      cardAnchorX: 80,
      cardAnchorY: 28,
    },
    {
      id: 3,
      image: "/assets/images/itra-race-page.png",
      urlHash: "#details",
      title: "Finisher Level",
      tag: "Benchmark Performa Minimum",
      value: "Score 180",
      desc: "Skor performa ITRA minimum yang disarankan agar pelari sanggup finis sebelum Cut Off Time (COT).",
      pinX: 69.3,
      pinY: 68.5,
      cardStyle: { right: "-4%", bottom: "4%" },
      cardAnchorX: 80,
      cardAnchorY: 80,
    },
    {
      id: 4,
      image: "/assets/images/itra-race-page.png",
      urlHash: "#details",
      title: "Course Details",
      tag: "Parameter Resmi Race",
      value: "22.37 km | +2290m | 10 Jam",
      desc: "Spesifikasi rute: Jarak 22.37 km, akumulasi elevasi +2290m, dan waktu batas finis 10 Jam.",
      pinX: 57.1,
      pinY: 80.2,
      cardStyle: { right: "-4%", bottom: "4%" },
      cardAnchorX: 80,
      cardAnchorY: 80,
    },
    {
      id: 5,
      image: "/assets/images/itra-race-course.png",
      urlHash: "#course",
      title: "Type of Terrain",
      tag: "Komposisi Jenis Permukaan Rute",
      value: "60% Paths / 30% Tracks / 10% Roads",
      desc: "ITRA memberikan rincian transparan komposisi medan: 60% jalan setapak alam (Paths), 30% trek tanah/batu teknis (Tracks), dan hanya 10% jalan aspal (Roads).",
      pinX: 36.0,
      pinY: 86.8,
      cardStyle: { left: "-4%", top: "14%" },
      cardAnchorX: 20,
      cardAnchorY: 28,
    },
  ];

  const currentHighlight = step > 0 ? highlights[step - 1] : null;
  const currentImage = currentHighlight ? currentHighlight.image : "/assets/images/itra-race-page.png";
  const urlHash = currentHighlight ? currentHighlight.urlHash : "#details";

  return (
    <div className="flex flex-col h-full w-full">
      <SlideHeader title={slide.title || "Kenalan dengan ITRA"} subtitle={slide.subtitle} />

      {/* Main Container: Browser Window */}
      <div className="flex-1 mt-4 relative bg-near-black border border-white/20 rounded-2xl overflow-visible flex flex-col shadow-2xl">
        
        {/* Browser Top Bar with Absolute Centered Address Bar */}
        <div className="h-11 bg-white/10 border-b border-white/10 px-4 flex items-center justify-between flex-shrink-0 z-20 backdrop-blur-md rounded-t-2xl relative">
          {/* Left Side: Window Controls + Browser Tabs with Phosphor Icons */}
          <div className="flex items-center gap-3 z-10">
            <div className="flex items-center gap-1.5 mr-1">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>

            {/* Phosphor Icon Browser Tabs */}
            <div className="flex items-center gap-1 text-xs font-mono">
              <div
                className={`flex items-center gap-1.5 px-3 py-1 rounded-t-lg transition-all duration-300 ${
                  step < 5
                    ? "bg-near-black text-sunrise border-t-2 border-sunrise font-semibold shadow-md"
                    : "text-stone/60 hover:text-stone"
                }`}
              >
                <FileText size={14} weight={step < 5 ? "fill" : "regular"} className={step < 5 ? "text-sunrise" : "text-stone/60"} />
                <span>Race Details</span>
              </div>
              <div
                className={`flex items-center gap-1.5 px-3 py-1 rounded-t-lg transition-all duration-300 ${
                  step === 5
                    ? "bg-near-black text-sunrise border-t-2 border-sunrise font-semibold shadow-md"
                    : "text-stone/60 hover:text-stone"
                }`}
              >
                <MapTrifold size={14} weight={step === 5 ? "fill" : "regular"} className={step === 5 ? "text-sunrise" : "text-stone/60"} />
                <span>Race Course</span>
              </div>
            </div>
          </div>

          {/* Absolute Dead-Center Address Bar across total browser width */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-near-black/95 border border-white/15 px-5 py-1 rounded-full text-xs text-stone font-mono whitespace-nowrap flex items-center gap-1.5 shadow-inner">
            <span className="text-moss">https://</span>
            <span className="text-stone">itra-run.com/races/merbabu-20k</span>
            <span className="text-sunrise font-bold">{urlHash}</span>
          </div>

          {/* Right Side: Step Counter */}
          <div className="w-12 text-right text-xs font-mono text-stone font-semibold z-10">
            {step}/5
          </div>
        </div>

        {/* Screenshot Viewport with Perfectly Synced Cursor Glide & Click Transition */}
        <div className="flex-1 relative overflow-visible bg-[#111113] flex items-center justify-center rounded-b-2xl">
          
          {/* Stacked Images - Image 2 fades in ONLY AFTER the cursor clicks at 0.5s */}
          <div className="absolute inset-0 w-full h-full rounded-b-2xl overflow-hidden">
            <motion.img
              src="/assets/images/itra-race-page.png"
              alt="ITRA Race Details"
              initial={false}
              animate={{
                opacity: step === 5 ? 0 : 1,
                scale: step === 5 ? 0.99 : 1,
              }}
              transition={{
                duration: 0.45,
                delay: step === 5 ? 0.55 : 0, // Keep Image 1 visible until cursor clicks!
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
            />
            <motion.img
              src="/assets/images/itra-race-course.png"
              alt="ITRA Race Course"
              initial={false}
              animate={{
                opacity: step === 5 ? 1 : 0,
                scale: step === 5 ? 1 : 1.01,
              }}
              transition={{
                duration: 0.45,
                delay: step === 5 ? 0.55 : 0, // Cross-fade Image 2 RIGHT AS THE CURSOR CLICKS!
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
            />
          </div>

          {/* Animated Mouse Cursor Gliding & Clicking 'RACE COURSE' Tab on Step 5 */}
          <AnimatePresence>
            {step === 5 && (
              <motion.div
                key="cursor-step-5"
                initial={{ left: "55%", top: "90%", opacity: 0, scale: 1 }}
                animate={{
                  left: ["55%", "31.0%", "31.0%", "31.0%"],
                  top: ["90%", "74.5%", "74.5%", "74.5%"],
                  opacity: [0, 1, 1, 0],
                  scale: [1, 1, 0.7, 1],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 1.4,
                  times: [0, 0.45, 0.65, 1],
                  ease: "easeOut",
                }}
                className="absolute z-50 pointer-events-none -translate-x-1/2 -translate-y-1/2"
              >
                <div className="relative flex items-center justify-center">
                  {/* Glowing Cursor Icon */}
                  <Cursor
                    size={36}
                    weight="fill"
                    className="text-sunrise fill-sunrise stroke-near-black stroke-2 drop-shadow-[0_10px_25px_rgba(242,140,82,0.95)] transform -rotate-12"
                  />
                  {/* Click Ripple Effect Ring */}
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [0, 3, 0], opacity: [0, 1, 0] }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                    className="absolute w-8 h-8 rounded-full border-2 border-sunrise bg-sunrise/50 shadow-[0_0_25px_rgba(242,140,82,1)] pointer-events-none"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* SVG Connecting Lines Layer */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-20">
            <AnimatePresence>
              {currentHighlight && (
                <g key={currentHighlight.id}>
                  {/* Connecting Line */}
                  <motion.line
                    x1={`${currentHighlight.cardAnchorX}%`}
                    y1={`${currentHighlight.cardAnchorY}%`}
                    x2={`${currentHighlight.pinX}%`}
                    y2={`${currentHighlight.pinY}%`}
                    stroke="var(--color-sunrise)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, delay: step === 5 ? 0.55 : 0 }}
                  />
                  {/* End Target Dot on Card Anchor */}
                  <motion.circle
                    cx={`${currentHighlight.cardAnchorX}%`}
                    cy={`${currentHighlight.cardAnchorY}%`}
                    r="4"
                    fill="var(--color-sunrise)"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: step === 5 ? 0.55 : 0 }}
                  />
                </g>
              )}
            </AnimatePresence>
          </svg>

          {/* Target Pulsing Pin Markers */}
          {highlights.map((h, i) => {
            const isCurrent = step === i + 1;
            if (!isCurrent) return null;

            return (
              <motion.div
                key={h.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: step === 5 ? 0.55 : 0 }}
                className="absolute z-30 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{ left: `${h.pinX}%`, top: `${h.pinY}%` }}
              >
                <span className="relative flex h-6 w-6 items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sunrise opacity-75" />
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-sunrise border-2 border-near-black shadow-xl" />
                </span>
              </motion.div>
            );
          })}

          {/* Floating Explanation Card */}
          <AnimatePresence mode="wait">
            {currentHighlight ? (
              <motion.div
                key={currentHighlight.id}
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                transition={{ duration: 0.3, delay: step === 5 ? 0.55 : 0 }}
                style={currentHighlight.cardStyle}
                className="absolute z-40 bg-near-black/95 border-2 border-sunrise p-5 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.95)] backdrop-blur-2xl max-w-md pointer-events-none"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-sunrise/20 border border-sunrise/40 text-sunrise font-mono text-xs font-semibold">
                    {currentHighlight.tag}
                  </span>
                  <span className="text-stone text-xs font-mono">
                    Poin {step} dari 5
                  </span>
                </div>

                <div className="flex items-baseline gap-3 mb-2">
                  <h3 className="text-2xl font-display font-bold text-white">
                    {currentHighlight.title}
                  </h3>
                  <span className="text-[15px] font-mono text-sunrise font-bold">
                    {currentHighlight.value}
                  </span>
                </div>

                <p className="text-sm text-warm-white font-sans leading-relaxed">
                  {currentHighlight.desc}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="intro-banner"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 bg-near-black/90 border border-white/20 px-8 py-4 rounded-2xl shadow-2xl backdrop-blur-xl flex items-center gap-6 max-w-2xl text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-sunrise/10 border border-sunrise/30 flex items-center justify-center text-sunrise text-base font-mono font-bold flex-shrink-0">
                  iTRA
                </div>
                <div className="text-left">
                  <h4 className="text-base font-display font-bold text-white">
                    Membaca Karakter Race ITRA
                  </h4>
                  <p className="text-xs text-stone">
                    Beberapa informasi penting yang bisa kita dapatkan dari halaman ITRA.
                  </p>
                </div>
                <span className="text-xs text-sunrise font-mono font-bold animate-pulse whitespace-nowrap">
                  Tekan Kanan ➔
                </span>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
};
