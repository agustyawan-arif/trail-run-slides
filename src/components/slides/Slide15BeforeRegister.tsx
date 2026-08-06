import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideHeader } from '../ui/SlideHeader';
import { SlideContent } from '@/data/slides';
import { StepDots } from '../ui/StepDots';
import { useEventListener } from 'usehooks-ts';
import { usePresentation } from '../presentation/PresentationContext';
import { 
  Ruler, 
  TrendUp, 
  Timer, 
  Drop, 
  Flag, 
  Clock, 
  ChartLineUp, 
  Medal, 
  Image as ImageIcon, 
  FileText, 
  Columns, 
  ArrowsOut, 
  X,
  Sparkle,
  Scroll,
  MagnifyingGlassPlus
} from '@phosphor-icons/react';

type ViewMode = 'visual' | 'detailed' | 'dual';

export const Slide15BeforeRegister = ({ slide }: { slide: SlideContent }) => {
  const [step, setStep] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('visual');
  const [activeLightbox, setActiveLightbox] = useState<string | null>(null);
  const { isOverview } = usePresentation();

  useEventListener('keydown', (e: KeyboardEvent) => {
    if (isOverview || activeLightbox) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      if (step < 9) {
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

  const criteria = [
    { 
      id: 1, 
      label: "Distance (Jarak)", 
      val: "20 KM", 
      desc: "Jarak total lintasan. 20K di gunung sangat berbeda dari 20K di jalan raya — medan terjal memperlambat pace hingga 2–3x lipat.",
      Icon: Ruler,
      color: "text-amber-400",
      borderColor: "border-amber-400/50",
      bgColor: "bg-amber-400/10",
      x: -36, y: 8,
    },
    { 
      id: 2, 
      label: "Elevation Gain", 
      val: "+2,290 m", 
      desc: "Akumulasi tanjakan vertikal total. Angka ini menentukan seberapa berat race — semakin tinggi, semakin banyak tenaga otot yang terkuras.",
      Icon: TrendUp,
      color: "text-sunrise",
      borderColor: "border-sunrise/50",
      bgColor: "bg-sunrise/10",
      x: 36, y: 8,
    },
    { 
      id: 3, 
      label: "Cut-Off Time (COT)", 
      val: "10 Jam Max", 
      desc: "Batas waktu maksimal untuk menyelesaikan seluruh race. Jika melebihi batas, otomatis dinyatakan DNF (Did Not Finish).",
      Icon: Timer,
      color: "text-red-400",
      borderColor: "border-red-400/50",
      bgColor: "bg-red-400/10",
      x: 36, y: 30,
    },
    { 
      id: 4, 
      label: "Water Station", 
      val: "2 Lokasi", 
      desc: "Titik pengisian air di sepanjang rute: WS 1 di Thekelan (Km 3) dan WS 2 di Pos 3 (Km 12/18). Strategi hidrasi harus disiapkan di antara titik ini.",
      Icon: Drop,
      color: "text-sky-400",
      borderColor: "border-sky-400/50",
      bgColor: "bg-sky-400/10",
      x: 36, y: 52,
    },
    { 
      id: 5, 
      label: "COP & Checkpoint", 
      val: "Pemancar & Puncak", 
      desc: "Cut-Off Point di Pemancar (Km 13, 2.845m) dengan batas 6 jam — gagal di sini = DNF. Checkpoint di Puncak Triangulasi (Km 15, 3.145m) sebagai titik tertinggi rute.",
      Icon: Flag,
      color: "text-emerald-400",
      borderColor: "border-emerald-400/50",
      bgColor: "bg-emerald-400/10",
      x: 36, y: 74,
    },
    { 
      id: 6, 
      label: "Jadwal Start & Finish", 
      val: "05:15 – 15:15", 
      desc: "Start pukul 05:15 AM dan batas Finish pukul 03:15 PM pada 6 Juni 2026. Artinya sebagian besar race berlangsung di bawah terik matahari.",
      Icon: Clock,
      color: "text-indigo-400",
      borderColor: "border-indigo-400/50",
      bgColor: "bg-indigo-400/10",
      x: -36, y: 74,
    },
    { 
      id: 7, 
      label: "Elevation Profile", 
      val: "Grafik Naik-Turun", 
      desc: "Grafik profil elevasi menunjukkan pola rute: tanjakan tajam di awal menuju puncak, lalu turunan panjang. Penting untuk strategi pacing & nutrisi.",
      Icon: ChartLineUp,
      color: "text-purple-400",
      borderColor: "border-purple-400/50",
      bgColor: "bg-purple-400/10",
      x: -36, y: 52,
    },
    { 
      id: 8, 
      label: "Sertifikasi Race", 
      val: "ISF · ITRA · UTMB", 
      desc: "Race bersertifikat International Skyrunning Federation, terdaftar di ITRA, dan terindeks UTMB. Poin ITRA dari race ini bisa dipakai daftar race internasional.",
      Icon: Medal,
      color: "text-yellow-400",
      borderColor: "border-yellow-400/50",
      bgColor: "bg-yellow-400/10",
      x: -36, y: 30,
    },
  ];

  return (
    <div className="flex flex-col h-full w-full relative">
      {/* Slide Header with View Mode Controls */}
      <div className="flex items-center justify-between">
        <SlideHeader 
          title={slide.title || "Sebelum Daftar Race…"} 
          subtitle="Komponen Penting yang Bisa Dibaca dari Poster Race" 
        />

        {/* View Switcher Controls */}
        <div className="flex items-center gap-1.5 bg-near-black/80 border border-white/15 p-1 rounded-xl backdrop-blur-md shadow-lg z-30">
          <button
            onClick={() => setViewMode('visual')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
              viewMode === 'visual'
                ? "bg-sunrise text-near-black font-bold shadow-md"
                : "text-stone hover:text-white hover:bg-white/5"
            }`}
            title="Tampilkan Poster Visual Promo"
          >
            <ImageIcon size={16} weight={viewMode === 'visual' ? "bold" : "regular"} />
            <span>Poster Visual</span>
          </button>

          <button
            onClick={() => setViewMode('detailed')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
              viewMode === 'detailed'
                ? "bg-sunrise text-near-black font-bold shadow-md"
                : "text-stone hover:text-white hover:bg-white/5"
            }`}
            title="Tampilkan Detail Teknis & Profile Rute"
          >
            <FileText size={16} weight={viewMode === 'detailed' ? "bold" : "regular"} />
            <span>Detail Teknis</span>
          </button>

          <button
            onClick={() => setViewMode('dual')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
              viewMode === 'dual'
                ? "bg-sunrise text-near-black font-bold shadow-md"
                : "text-stone hover:text-white hover:bg-white/5"
            }`}
            title="Tampilkan Kedua Poster Berdampingan"
          >
            <Columns size={16} weight={viewMode === 'dual' ? "bold" : "regular"} />
            <span>Dua Poster</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="flex-1 flex items-center justify-center relative mt-6">
        
        {/* Center Poster Container */}
        <div className="relative z-10 flex items-center justify-center transition-all duration-500">
          
          {/* Dual Mode View */}
          {viewMode === 'dual' ? (
            <div className="flex items-center gap-4">
              {/* Visual Poster Card */}
              <div 
                onClick={() => setActiveLightbox('/assets/images/skyrace-poster-main.jpg')}
                className="group relative w-60 aspect-[4/5] h-[460px] rounded-2xl overflow-hidden border-2 border-white/20 hover:border-sunrise/60 bg-near-black/90 shadow-2xl transition-all duration-300 cursor-pointer hover:scale-[1.02] flex items-center justify-center"
              >
                <img 
                  src="/assets/images/skyrace-poster-main.jpg" 
                  alt="Skyrace Poster Visual" 
                  className="w-full h-full object-contain p-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 opacity-80 pointer-events-none" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 border border-white/20 backdrop-blur-md text-[10px] font-mono text-sunrise font-bold flex items-center gap-1">
                  <ImageIcon size={12} /> Poster Visual
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-white/80 group-hover:text-sunrise transition-colors pointer-events-none">
                  <span>Klik untuk perbesar</span>
                  <ArrowsOut size={14} />
                </div>
              </div>

              {/* Detailed Poster Card */}
              <div 
                onClick={() => setActiveLightbox('/assets/images/skyrace-poster-detailed.jpg')}
                className="group relative w-60 aspect-[4/5] h-[460px] rounded-2xl overflow-hidden border-2 border-sunrise/40 hover:border-sunrise bg-near-black/90 shadow-2xl transition-all duration-300 cursor-pointer hover:scale-[1.02] flex items-center justify-center"
              >
                <img 
                  src="/assets/images/skyrace-poster-detailed.jpg" 
                  alt="Skyrace Poster Detailed Info" 
                  className="w-full h-full object-contain p-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 opacity-80 pointer-events-none" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 border border-sunrise/30 backdrop-blur-md text-[10px] font-mono text-sky-400 font-bold flex items-center gap-1">
                  <FileText size={12} /> Technical Profile
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-white/80 group-hover:text-sunrise transition-colors pointer-events-none">
                  <span>Klik untuk perbesar</span>
                  <ArrowsOut size={14} />
                </div>
              </div>
            </div>
          ) : (
            /* Single Image Display (Visual OR Detailed) */
            <div 
              onClick={() => setActiveLightbox(viewMode === 'visual' ? '/assets/images/skyrace-poster-main.jpg' : '/assets/images/skyrace-poster-detailed.jpg')}
              className="group relative w-76 aspect-[4/5] h-[480px] rounded-2xl overflow-hidden border-2 border-white/20 hover:border-sunrise bg-near-black/90 shadow-2xl transition-all duration-300 cursor-pointer hover:scale-[1.01] flex items-center justify-center"
            >
              <AnimatePresence mode="wait">
                <motion.img 
                  key={viewMode}
                  src={viewMode === 'visual' ? '/assets/images/skyrace-poster-main.jpg' : '/assets/images/skyrace-poster-detailed.jpg'} 
                  alt="Race Poster" 
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-contain p-1"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />

              {/* View Badge */}
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 border border-white/20 backdrop-blur-md text-xs font-mono text-sunrise font-semibold flex items-center gap-1.5 pointer-events-none">
                {viewMode === 'visual' ? (
                  <>
                    <ImageIcon size={14} /> Poster Visual Event
                  </>
                ) : (
                  <>
                    <FileText size={14} className="text-sky-400" /> Detail Rute & Elevasi
                  </>
                )}
              </div>

              {/* Quick Switch Button overlay on bottom left */}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setViewMode(prev => prev === 'visual' ? 'detailed' : 'visual');
                }}
                className="absolute top-3 right-3 px-3 py-1 rounded-full bg-sunrise/20 hover:bg-sunrise border border-sunrise/40 hover:border-sunrise text-sunrise hover:text-near-black text-xs font-mono transition-all backdrop-blur-md flex items-center gap-1 shadow-lg"
              >
                <span>Switch Poster</span>
              </button>

              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-stone group-hover:text-white transition-colors pointer-events-none">
                <span className="flex items-center gap-1.5"><MagnifyingGlassPlus size={14} /> Klik untuk Zoom Fullscreen</span>
                <ArrowsOut size={16} />
              </div>
            </div>
          )}

        </div>

        {/* 7 Criteria Floating Cards Around the Poster */}
        {criteria.map((item, i) => {
          const isVisible = step >= i + 1;
          const isCurrent = step === i + 1;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ 
                opacity: isVisible ? 1 : 0.25, 
                scale: isCurrent ? 1.05 : isVisible ? 1 : 0.85,
                filter: isVisible ? "blur(0px)" : "blur(2px)",
              }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={`absolute z-20 transition-all ${isVisible ? "pointer-events-auto" : "pointer-events-none"}`}
              style={{ 
                left: `calc(50% + ${item.x}%)`, 
                top: `${item.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <div 
                className={`p-4 rounded-2xl shadow-2xl backdrop-blur-xl w-60 border-2 transition-all duration-300 ${
                  isCurrent 
                    ? `bg-near-black/95 ${item.borderColor} shadow-[0_10px_35px_rgba(0,0,0,0.8)] ring-2 ring-sunrise/50` 
                    : isVisible
                    ? "bg-near-black/80 border-white/15 hover:border-white/30"
                    : "bg-near-black/40 border-white/5 opacity-40"
                }`}
              >
                {/* Header Badge & Source Tag */}
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg ${item.bgColor} ${item.color}`}>
                      <item.Icon size={16} weight="fill" />
                    </div>
                    <span className="text-[10px] font-mono text-stone uppercase tracking-wider">
                      Poin {item.id}
                    </span>
                  </div>

                  {isVisible && (
                    <span className={`text-xs font-mono font-bold ${item.color} bg-white/5 px-2 py-0.5 rounded-full border border-white/10`}>
                      {item.val}
                    </span>
                  )}
                </div>

                {/* Title */}
                <div className="flex items-center justify-between gap-1">
                  <h4 className={`font-display font-bold text-base leading-snug ${isCurrent ? "text-white" : "text-stone"}`}>
                    {item.label}
                  </h4>
                </div>



                {/* Animated Body Description & Note on Active Step */}
                <AnimatePresence>
                  {isCurrent && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-xs text-warm-white/90 font-sans mt-2 leading-relaxed border-t border-white/10 pt-2 space-y-1.5"
                    >
                      <p>{item.desc}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}

        {/* Subtle, elegant Takeaway Badge on step 8 */}
        <AnimatePresence>
          {step === 9 && (
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-2 left-1/2 -translate-x-1/2 z-40 bg-near-black/95 border border-sunrise/40 text-warm-white px-5 py-2.5 rounded-full text-xs font-mono backdrop-blur-xl shadow-xl flex items-center gap-2"
            >
              <Sparkle size={15} weight="fill" className="text-sunrise flex-shrink-0" />
              <span>
                <strong className="text-sunrise font-semibold">Takeaway:</strong> Semua info dasar ada di poster — pelajari setiap komponen sebelum memutuskan daftar!
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal Zoom for Poster */}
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
              {/* Close Button */}
              <button 
                onClick={() => setActiveLightbox(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 border border-white/30 text-white hover:text-sunrise transition-colors"
              >
                <X size={24} />
              </button>

              <img 
                src={activeLightbox} 
                alt="Poster Lightbox Zoom" 
                className="max-h-[85vh] w-auto object-contain rounded-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Step Progress */}
      <div className="mt-auto pt-2">
        <StepDots current={step} total={9} />
      </div>
    </div>
  );
};

