import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideContent } from '@/data/slides';
import { StepDots } from '../ui/StepDots';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import { SlideHeader } from '../ui/SlideHeader';
import { Camera } from '@phosphor-icons/react';

export const Slide11Gear = ({ slide }: { slide: SlideContent }) => {
  const [step, setStep] = useState(0);
  const [manualPhoto, setManualPhoto] = useState<'A' | 'B' | null>(null);
  const { isOverview } = usePresentation();

  const totalSteps = 11;

  useEventListener('keydown', (e: KeyboardEvent) => {
    if (isOverview) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      if (step < totalSteps) {
        e.stopPropagation();
        setStep(prev => {
          setManualPhoto(null);
          return prev + 1;
        });
      }
    }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      if (step > 0) {
        e.stopPropagation();
        setStep(prev => {
          setManualPhoto(null);
          return prev - 1;
        });
      }
    }
  }, undefined, { capture: true });

  const gearItems = [
    // === GAMBAR A (Setup A: Steps 1 - 7) ===
    {
      id: 1,
      photo: 'A' as const,
      side: 'left' as const,
      sectionTag: "GAMBAR A (1/7)",
      name: "Hydration Vest",
      desc: "Rompi lari khusus yang menempel ketat di badan agar air & perlengkapan tidak bergoncang saat lari.",
      pin: { x: 22, y: 52 },
      cardY: 38,
      anchorY: 50,
    },
    {
      id: 2,
      photo: 'A' as const,
      side: 'left' as const,
      sectionTag: "GAMBAR A (2/7)",
      name: "Soft Flasks (Botol Lunak)",
      desc: "Botol elastis yang menyusut saat air diminum, menghilangkan bunyi kocokan air di punggung.",
      pin: { x: 52, y: 22 },
      cardY: 10,
      anchorY: 22, // Line points directly to Soft Flasks card center-right at y:22%
    },
    {
      id: 3,
      photo: 'A' as const,
      side: 'left' as const,
      sectionTag: "GAMBAR A (3/7)",
      name: "Headlamp (Senter Kepala)",
      desc: "Senter kepala penerang wajib untuk lari malam hari atau dini hari sebelum matahari terbit.",
      pin: { x: 41, y: 45 },
      cardY: 30,
      anchorY: 42,
    },
    {
      id: 4,
      photo: 'A' as const,
      side: 'right' as const,
      sectionTag: "GAMBAR A (4/7)",
      name: "GPS Smartwatch",
      desc: "Jam tangan GPS khusus untuk melacak rute GPX navigasi, pace, elevasi, & ritme jantung.",
      pin: { x: 84, y: 34 },
      cardY: 18,
      anchorY: 30,
    },
    {
      id: 5,
      photo: 'A' as const,
      side: 'right' as const,
      sectionTag: "GAMBAR A (5/7)",
      name: "Mandatory Safety Kit",
      desc: "Kit keselamatan wajib race: Emergency blanket (selimut foil), P3K 12-in-1, HP, & peluit darurat.",
      pin: { x: 68, y: 52 },
      cardY: 38,
      anchorY: 50,
    },
    {
      id: 6,
      photo: 'A' as const,
      side: 'right' as const,
      sectionTag: "GAMBAR A (6/7)",
      name: "Nutrition: Gels & Energy Bar",
      desc: "Asupan karbohidrat cepat serap (Strive Energy Bar & EJ Sport Gel) dikonsumsi rutin setiap 30–45 menit.",
      pin: { x: 74, y: 28 },
      cardY: 12,
      anchorY: 24,
    },
    {
      id: 7,
      photo: 'A' as const,
      side: 'right' as const,
      sectionTag: "GAMBAR A (7/7)",
      name: "Windbreaker Jacket (Jaket Angin)",
      desc: "Jaket pelindung angin & suhu dingin di puncak gunung yang sangat ringan & muat dilipat kecil.",
      pin: { x: 60, y: 82 },
      cardY: 60,
      anchorY: 72,
    },

    // === GAMBAR B (Setup B: Steps 8 - 11) ===
    {
      id: 8,
      photo: 'B' as const,
      side: 'left' as const,
      sectionTag: "GAMBAR B (1/4)",
      name: "Trekking Poles (Tongkat Gunung)",
      desc: "Memindahkan beban dari otot paha ke lengan, menghemat tenaga hingga 25% di tanjakan curam.",
      pin: { x: 18, y: 68 },
      cardY: 52,
      anchorY: 64,
    },
    {
      id: 9,
      photo: 'B' as const,
      side: 'left' as const,
      sectionTag: "GAMBAR B (2/4)",
      name: "Running Belt & Storage",
      desc: "Sabuk lari elastis untuk menyimpan HP, nutrisi ekstra, atau trekking poles yang dilipat.",
      pin: { x: 32, y: 68 },
      cardY: 52,
      anchorY: 64,
    },
    {
      id: 10,
      photo: 'B' as const,
      side: 'right' as const,
      sectionTag: "GAMBAR B (3/4)",
      name: "Extra Hydration & Electrolytes",
      desc: "Soft flask cadangan, Himalaya Salt Candy, & Pocari Sweat powder untuk mencegah kram otot.",
      pin: { x: 82, y: 72 },
      cardY: 55,
      anchorY: 67,
    },
    {
      id: 11,
      photo: 'B' as const,
      side: 'right' as const,
      sectionTag: "GAMBAR B (4/4)",
      name: "Topi Trail & Sarung Tangan",
      desc: "Topi trail anti-panas dengan ventilasi breathability tinggi + sarung tangan pelindung vegetasi.",
      pin: { x: 52, y: 48 },
      cardY: 35,
      anchorY: 47,
    },
  ];

  const currentItem = step > 0 ? gearItems[step - 1] : null;

  // Automatically follow step's photo or manual toggle
  const activePhoto = manualPhoto 
    ? manualPhoto 
    : currentItem 
    ? currentItem.photo 
    : 'A';

  return (
    <div className="flex flex-col h-full w-full">
      <SlideHeader 
        title={slide.title || "Perlengkapan Trail Running"} 
        subtitle={slide.subtitle || "Inspeksi detail Gambar 1 (Setup A) & Gambar 2 (Setup B)"}
      />

      <div className="flex-1 mt-3 relative bg-near-black border border-white/20 rounded-2xl overflow-hidden flex flex-col shadow-2xl">
        
        {/* Photo Switcher Header Tabs */}
        <div className="h-11 bg-white/10 border-b border-white/10 px-6 flex items-center justify-between z-20 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="text-stone text-xs font-mono font-semibold flex items-center gap-1.5">
              <Camera size={16} className="text-sunrise" />
              <span>SETUP LAYOUT:</span>
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setManualPhoto('A')}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-all duration-300 ${
                  activePhoto === 'A'
                    ? "bg-sunrise text-near-black font-bold shadow-md"
                    : "bg-white/5 text-stone hover:text-white border border-white/10"
                }`}
              >
                📸 Gambar 1 (Setup A)
              </button>
              <button
                onClick={() => setManualPhoto('B')}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-all duration-300 ${
                  activePhoto === 'B'
                    ? "bg-sunrise text-near-black font-bold shadow-md"
                    : "bg-white/5 text-stone hover:text-white border border-white/10"
                }`}
              >
                📸 Gambar 2 (Setup B)
              </button>
            </div>
          </div>

          <div className="text-xs font-mono text-stone">
            Item {step}/{totalSteps}
          </div>
        </div>

        {/* 3-Column Viewport: Dynamic Left Sidebar | Center 4:3 Photo | Dynamic Right Sidebar */}
        <div className="flex-1 relative overflow-hidden bg-[#0d0d0f] flex items-center justify-between p-4 md:p-6">
          
          {/* LEFT SIDEBAR AREA (Dynamic Height Floating Card) */}
          <div className="w-[280px] lg:w-[340px] flex-shrink-0 z-40 relative h-full pointer-events-auto">
            <AnimatePresence mode="wait">
              {currentItem && currentItem.side === 'left' && (
                <motion.div
                  key={`left-${currentItem.id}`}
                  initial={{ opacity: 0, x: -20, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -15, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  style={{ top: `${currentItem.cardY}%` }}
                  className="absolute left-0 bg-near-black/95 border-2 border-sunrise p-5 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.95)] backdrop-blur-2xl w-full"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-sunrise/20 border border-sunrise/40 text-sunrise font-mono text-[11px] font-semibold">
                      {currentItem.sectionTag}
                    </span>
                    <span className="text-stone text-[11px] font-mono">
                      Item {step} dari {totalSteps}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-white mb-1.5">
                    {currentItem.name}
                  </h3>

                  <p className="text-xs text-warm-white font-sans leading-relaxed">
                    {currentItem.desc}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CENTER 4:3 PHOTO FRAME (100% UNCOVERED & VISIBLE) */}
          <div className="relative aspect-[4/3] h-full max-w-[calc(100%-600px)] max-h-full rounded-xl overflow-visible shadow-2xl flex items-center justify-center border border-white/10 flex-shrink-0">
            <motion.img
              src="/assets/photos/gear-layout-a.png"
              alt="Gear Layout Setup A"
              initial={false}
              animate={{
                opacity: activePhoto === 'A' ? 1 : 0,
                scale: activePhoto === 'A' ? 1 : 1.02,
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full object-cover rounded-xl"
            />
            <motion.img
              src="/assets/photos/gear-layout-b.png"
              alt="Gear Layout Setup B"
              initial={false}
              animate={{
                opacity: activePhoto === 'B' ? 1 : 0,
                scale: activePhoto === 'B' ? 1 : 1.02,
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full object-cover rounded-xl"
            />

            {/* SVG Connecting Lines — pixel-space, no AnimatePresence (instant swap, zero ghost lag) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible">
              {currentItem && currentItem.photo === activePhoto && (
                <g key={`svg-line-${currentItem.id}-${activePhoto}`}>
                  <motion.line
                    x1={`${currentItem.pin.x}%`}
                    y1={`${currentItem.pin.y}%`}
                    x2={`${currentItem.side === 'left' ? -15 : 115}%`}
                    y2={`${currentItem.anchorY}%`}
                    stroke="var(--color-sunrise)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                  <motion.circle
                    cx={`${currentItem.side === 'left' ? -15 : 115}%`}
                    cy={`${currentItem.anchorY}%`}
                    r="4"
                    fill="var(--color-sunrise)"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.15 }}
                  />
                </g>
              )}
            </svg>

            {/* Active Gear Pulsing Target Pin Marker — instant swap matching ITRA style */}
            {gearItems.map((item, i) => {
              const isCurrent = step === i + 1 && item.photo === activePhoto;
              if (!isCurrent) return null;
              return (
                <motion.div
                  key={item.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 350, damping: 22 }}
                  className="absolute z-30 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ left: `${item.pin.x}%`, top: `${item.pin.y}%` }}
                >
                  <span className="relative flex h-6 w-6 items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sunrise opacity-75" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-sunrise border-2 border-near-black shadow-xl" />
                  </span>
                </motion.div>
              );
            })}

            {/* Introductory Card when step === 0 */}
            <AnimatePresence>
              {step === 0 && (
                <motion.div
                  key="gear-intro"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 bg-near-black/90 border border-white/20 px-6 py-3 rounded-2xl shadow-2xl backdrop-blur-xl flex items-center gap-4 max-w-lg text-center pointer-events-none"
                >
                  <div className="w-9 h-9 rounded-xl bg-sunrise/10 border border-sunrise/30 flex items-center justify-center text-sunrise text-base font-mono font-bold flex-shrink-0">
                    🎒
                  </div>
                  <div className="text-left">
                    <h4 className="text-sm font-display font-bold text-white">
                      Anatomi Perlengkapan Trail Running
                    </h4>
                    <p className="text-[11px] text-stone">
                      Tekan Next untuk mulai inspeksi Gambar 1 (Step 1–7), lalu Gambar 2 (Step 8–11).
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT SIDEBAR AREA (Dynamic Height Floating Card) */}
          <div className="w-[280px] lg:w-[340px] flex-shrink-0 z-40 relative h-full pointer-events-auto">
            <AnimatePresence mode="wait">
              {currentItem && currentItem.side === 'right' && (
                <motion.div
                  key={`right-${currentItem.id}`}
                  initial={{ opacity: 0, x: 20, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 15, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  style={{ top: `${currentItem.cardY}%` }}
                  className="absolute right-0 bg-near-black/95 border-2 border-sunrise p-5 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.95)] backdrop-blur-2xl w-full"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-sunrise/20 border border-sunrise/40 text-sunrise font-mono text-[11px] font-semibold">
                      {currentItem.sectionTag}
                    </span>
                    <span className="text-stone text-[11px] font-mono">
                      Item {step} dari {totalSteps}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-white mb-1.5">
                    {currentItem.name}
                  </h3>

                  <p className="text-xs text-warm-white font-sans leading-relaxed">
                    {currentItem.desc}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

      <div className="mt-2">
        <StepDots current={step} total={totalSteps} />
      </div>
    </div>
  );
};
