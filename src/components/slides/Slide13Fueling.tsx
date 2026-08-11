import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { StepDots } from '../ui/StepDots';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import { 
  Alarm, 
  Watch, 
  Lightning, 
  Cookie, 
  Drop, 
  Sparkle,
  CheckCircle,
  Clock,
  Bell
} from '@phosphor-icons/react';

export const Slide13Fueling = ({ slide }: { slide: SlideContent }) => {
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

  const categories = [
    {
      id: 1,
      title: "Energy Gel / Chews",
      tag: "Praktis & Instan",
      desc: "Diserap cepat oleh tubuh, praktis dibawa di saku vest.",
      Icon: Lightning,
      color: "text-amber-400",
      borderColor: "border-amber-400/40",
      bgColor: "bg-amber-400/10",
      examples: ["Energy Gel", "Energy Chews", "Gula Aren Liquid"]
    },
    {
      id: 2,
      title: "Real Food (Alami)",
      tag: "Ramah di Lambung",
      desc: "Gula alami & nutrisi utuh, cocok untuk menghindari rasa mual.",
      Icon: Cookie,
      color: "text-emerald-400",
      borderColor: "border-emerald-400/40",
      bgColor: "bg-emerald-400/10",
      examples: ["Kurma", "Pisang di WS", "Semangka", "Oat Bar"]
    },
    {
      id: 3,
      title: "Solid Snacks",
      tag: "Pengganjal Lapar",
      desc: "Memberikan rasa kenyang saat durasi lari yang cukup panjang.",
      Icon: Clock,
      color: "text-sky-400",
      borderColor: "border-sky-400/40",
      bgColor: "bg-sky-400/10",
      examples: ["Energy Bar", "Biskuit", "Roti Mini"]
    },
    {
      id: 4,
      title: "Elektrolit & Garam",
      tag: "Pencegah Kram",
      desc: "Menjaga keseimbangan cairan tubuh & fungsi otot.",
      Icon: Drop,
      color: "text-purple-400",
      borderColor: "border-purple-400/40",
      bgColor: "bg-purple-400/10",
      examples: ["Salt Caps", "Isotonic Drink", "Electrolyte Tablet"]
    }
  ];

  const intervals = ["00:30", "01:00", "01:30", "02:00"];

  return (
    <div className="flex flex-col h-full w-full relative">
      <SlideHeader 
        title={slide.title || "Strategi Fueling & Nutrisi"} 
        subtitle="Time-Based Nutrition: Konsistensi Asupan Setiap 30 Menit"
      />

      {/* Main Grid Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-4">
        
        {/* Left Column (5 Cols): Sportwatch Alert Visual */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="relative w-full max-w-sm bg-near-black/90 border-2 border-white/15 p-6 rounded-3xl shadow-2xl backdrop-blur-xl flex flex-col items-center text-center"
          >
            {/* Watch Header Badge */}
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-sunrise/20 border border-sunrise/40 text-sunrise text-xs font-mono font-bold mb-5">
              <Watch size={16} weight="fill" />
              <span>SPORTWATCH NUTRITION ALERT</span>
            </div>

            {/* Watch Face Graphic */}
            <div className="relative w-44 h-44 rounded-full border-4 border-sunrise/60 bg-near-black flex flex-col items-center justify-center shadow-[0_0_30px_rgba(242,140,82,0.2)] p-4 my-2">
              <motion.div
                animate={{ scale: step > 0 ? [1, 1.1, 1] : 1 }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="flex flex-col items-center"
              >
                <Alarm size={32} className="text-sunrise mb-1 animate-pulse" weight="fill" />
                <span className="text-xs font-mono text-stone uppercase tracking-widest">EVERY 30 MIN</span>
                <span className="text-2xl font-mono font-bold text-white tracking-wider mt-0.5">
                  {step > 0 && step <= 4 ? intervals[step - 1] : "30:00"}
                </span>
                <span className="text-[10px] font-mono text-sunrise font-semibold mt-1 bg-sunrise/10 px-2 py-0.5 rounded flex items-center gap-1">
                  <Bell size={12} weight="fill" /> TIME TO FUEL!
                </span>
              </motion.div>
            </div>

            {/* Watch Strategy Note */}
            <p className="text-xs font-sans text-stone mt-4 leading-relaxed">
              Atur <strong className="text-white">Nutrition Alert / Alarm</strong> di jam tangan lari untuk mengingatkan makan secara berkala sebelum energi dropped.
            </p>

            {/* Interval Timeline Pills */}
            <div className="grid grid-cols-4 gap-2 w-full mt-4 pt-4 border-t border-white/10">
              {intervals.map((time, idx) => {
                const isActive = step >= idx + 1;
                return (
                  <div 
                    key={time}
                    className={`py-1.5 px-1 rounded-xl text-center font-mono text-xs border transition-all ${
                      isActive 
                        ? "bg-sunrise text-near-black font-bold border-sunrise shadow-md" 
                        : "bg-white/5 text-stone border-white/10"
                    }`}
                  >
                    {time}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Right Column (7 Cols): Flexible Food Options */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-lg font-display font-bold text-white flex items-center gap-2">
              <span>Bebas Pilihan Makanan (Sesuai Kenikmatan Perut)</span>
            </h3>
            <span className="text-xs font-mono text-stone">Tekan arah kanan ➔</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {categories.map((cat, i) => {
              const isVisible = step >= i + 1;
              const isCurrent = step === i + 1;
              const Icon = cat.Icon;

              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ 
                    opacity: isVisible ? 1 : 0.3,
                    scale: isCurrent ? 1.02 : 1
                  }}
                  transition={{ duration: 0.3 }}
                  className={`p-4 rounded-2xl border-2 backdrop-blur-md transition-all ${
                    isCurrent 
                      ? `bg-near-black/95 ${cat.borderColor} shadow-xl ring-2 ring-sunrise/30` 
                      : isVisible 
                      ? "bg-near-black/80 border-white/15" 
                      : "bg-near-black/30 border-white/5"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`p-2 rounded-xl ${cat.bgColor} ${cat.color}`}>
                        <Icon size={18} weight="fill" />
                      </div>
                      <h4 className="font-display font-bold text-sm text-white">{cat.title}</h4>
                    </div>
                    <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border ${cat.bgColor} ${cat.color} ${cat.borderColor}`}>
                      {cat.tag}
                    </span>
                  </div>

                  <p className="text-xs text-stone mb-3 leading-relaxed">{cat.desc}</p>

                  {/* Examples Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                    {cat.examples.map((ex) => (
                      <span key={ex} className="text-[10px] font-mono bg-white/5 hover:bg-white/10 text-warm-white/90 px-2 py-0.5 rounded-md border border-white/10 flex items-center gap-1">
                        <CheckCircle size={10} className="text-sunrise" /> {ex}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Takeaway / Pro Tip Banner at Step 5 */}
          <AnimatePresence>
            {step === 5 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                className="mt-2 p-3.5 rounded-2xl bg-sunrise/15 border border-sunrise/40 text-warm-white text-xs font-mono backdrop-blur-md flex items-center gap-3 shadow-lg"
              >
                <Sparkle size={20} weight="fill" className="text-sunrise flex-shrink-0" />
                <div className="leading-relaxed">
                  <strong className="text-sunrise font-bold">Kunci Utama:</strong> Tidak ada makanan wajib! Yang terpenting adalah <span className="underline decoration-sunrise">konsistensi asupan energi setiap 30 menit</span> agar performa stabil hingga finish line.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Step Dots */}
      <div className="mt-auto pt-2">
        <StepDots current={step} total={5} />
      </div>
    </div>
  );
};
