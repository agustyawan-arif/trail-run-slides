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

  useEventListener('keydown', (e: KeyboardEvent) => {
    if (isOverview) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      if (step < 6) {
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

  const gearItems = [
    {
      id: 1,
      name: "Hydration Vest & Belt",
      primaryPhoto: 'A' as const,
      inBoth: true,
      tag: "Tampil di Setup A & B",
      desc: "Rompi & Running Belt hidrasi khusus yang menempel ketat di tubuh agar air & gear tidak berguncang saat lari.",
      pinA: { x: 22, y: 52 },
      pinB: { x: 47, y: 62 },
    },
    {
      id: 2,
      name: "Soft Flasks (Botol Lunak)",
      primaryPhoto: 'A' as const,
      inBoth: true,
      tag: "Tampil di Setup A & B",
      desc: "Botol fleksibel bermulut lemas yang menyusut saat air diminum, menghilangkan suara kocokan air.",
      pinA: { x: 52, y: 22 },
      pinB: { x: 81, y: 68 },
    },
    {
      id: 3,
      name: "Trekking Poles (Tongkat)",
      primaryPhoto: 'B' as const,
      inBoth: false,
      tag: "Featured di Setup B",
      desc: "Memindahkan beban dari otot kaki ke lengan, menghemat energi paha hingga 25% di tanjakan curam.",
      pinB: { x: 18, y: 68 },
    },
    {
      id: 4,
      name: "Mandatory Safety Kit & Headlamp",
      primaryPhoto: 'A' as const,
      inBoth: false,
      tag: "Featured di Setup A",
      desc: "Kit keselamatan wajib race: Emergency blanket (selimut foil), P3K 12-in-1, HP, & headlamp penerang malam.",
      pinA: { x: 72, y: 62 },
    },
    {
      id: 5,
      name: "Fueling: Gels & Garam Mineral",
      primaryPhoto: 'B' as const,
      inBoth: true,
      tag: "Tampil di Setup A & B",
      desc: "Energy Gel karbohidrat cepat serap + Himalaya Salt Candy untuk mencegah kram otot di cuaca ekstrem.",
      pinA: { x: 74, y: 28 },
      pinB: { x: 77, y: 30 },
    },
    {
      id: 6,
      name: "Apparel & Accessories",
      primaryPhoto: 'B' as const,
      inBoth: false,
      tag: "Featured di Setup B",
      desc: "Windproof jacket pelindung angin/dingin, topi trail breathability tinggi, sarung tangan, & jam tangan GPS.",
      pinB: { x: 52, y: 48 },
    },
  ];

  const currentItem = step > 0 ? gearItems[step - 1] : null;

  // Active photo determined by step or manual toggle
  const activePhoto = manualPhoto 
    ? manualPhoto 
    : currentItem 
    ? currentItem.primaryPhoto 
    : 'A';

  const currentPin = activePhoto === 'A' 
    ? (currentItem?.pinA || currentItem?.pinB)
    : (currentItem?.pinB || currentItem?.pinA);

  return (
    <div className="flex flex-col h-full w-full">
      <SlideHeader 
        title={slide.title || "Perlengkapan Trail Running"} 
        subtitle={slide.subtitle || "Flatlay gear breakdown & mandatory kit"}
      />

      <div className="flex-1 mt-4 relative bg-near-black border border-white/20 rounded-2xl overflow-hidden flex flex-col shadow-2xl">
        
        {/* Photo Switcher Header Tabs */}
        <div className="h-11 bg-white/10 border-b border-white/10 px-6 flex items-center justify-between z-20 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="text-stone text-xs font-mono font-semibold flex items-center gap-1.5">
              <Camera size={16} className="text-sunrise" />
              <span>GEAR FLATLAY VIEW:</span>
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
                📸 Setup A (Mandatory Kit & Tech)
              </button>
              <button
                onClick={() => setManualPhoto('B')}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-all duration-300 ${
                  activePhoto === 'B'
                    ? "bg-sunrise text-near-black font-bold shadow-md"
                    : "bg-white/5 text-stone hover:text-white border border-white/10"
                }`}
              >
                📸 Setup B (Race Kit & Poles)
              </button>
            </div>
          </div>

          <div className="text-xs font-mono text-stone">
            {step}/6 Items
          </div>
        </div>

        {/* Main Photo Viewport with Aspect-Ratio Preserving 4:3 Container */}
        <div className="flex-1 relative overflow-hidden bg-[#0d0d0f] flex items-center justify-center p-3">
          
          {/* 4:3 Aspect Container matching exact 1448x1086 photo resolution */}
          <div className="relative aspect-[4/3] h-full max-w-full max-h-full rounded-xl overflow-hidden shadow-2xl flex items-center justify-center border border-white/10">
            <motion.img
              src="/assets/photos/gear-layout-a.png"
              alt="Gear Layout Setup A"
              initial={false}
              animate={{
                opacity: activePhoto === 'A' ? 1 : 0,
                scale: activePhoto === 'A' ? 1 : 1.02,
              }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <motion.img
              src="/assets/photos/gear-layout-b.png"
              alt="Gear Layout Setup B"
              initial={false}
              animate={{
                opacity: activePhoto === 'B' ? 1 : 0,
                scale: activePhoto === 'B' ? 1 : 1.02,
              }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Active Gear Pulsing Target Pin Marker */}
            {currentItem && currentPin && (
              <motion.div
                key={`${currentItem.id}-${activePhoto}`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="absolute z-30 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{ left: `${currentPin.x}%`, top: `${currentPin.y}%` }}
              >
                <span className="relative flex h-8 w-8 items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sunrise opacity-75" />
                  <span className="relative inline-flex rounded-full h-5 w-5 bg-sunrise border-2 border-near-black shadow-2xl" />
                </span>
              </motion.div>
            )}
          </div>

          {/* Floating Gear Explanation Card */}
          <AnimatePresence mode="wait">
            {currentItem ? (
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-6 left-6 z-40 bg-near-black/95 border-2 border-sunrise p-6 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.95)] backdrop-blur-2xl max-w-lg"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-3 py-0.5 rounded-full bg-sunrise/20 border border-sunrise/40 text-sunrise font-mono text-xs font-semibold">
                    {currentItem.tag}
                  </span>
                  <span className="text-stone text-xs font-mono">
                    Gear {step} dari 6
                  </span>
                </div>

                <h3 className="text-2xl font-display font-bold text-white mb-2">
                  {currentItem.name}
                </h3>

                <p className="text-sm text-warm-white font-sans leading-relaxed">
                  {currentItem.desc}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="gear-intro"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 bg-near-black/90 border border-white/20 px-8 py-4 rounded-2xl shadow-2xl backdrop-blur-xl flex items-center gap-6 max-w-xl text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-sunrise/10 border border-sunrise/30 flex items-center justify-center text-sunrise text-lg font-mono font-bold flex-shrink-0">
                  🎒
                </div>
                <div className="text-left">
                  <h4 className="text-base font-display font-bold text-white">
                    Anatomi Perlengkapan Trail Running
                  </h4>
                  <p className="text-xs text-stone">
                    Gunakan tombol Setup A/B di atas atau tekan Next untuk inspeksi gear.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      <div className="mt-2">
        <StepDots current={step} total={6} />
      </div>
    </div>
  );
};
