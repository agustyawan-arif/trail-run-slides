"use client";

import React, { useRef, useState, useEffect } from 'react';
import { PresentationProvider, usePresentation } from './PresentationContext';
import { slides } from '@/data/slides';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize, LayoutGrid, MonitorPlay, HelpCircle, X, Keyboard } from 'lucide-react';
import clsx from 'clsx';
import { useEventListener } from 'usehooks-ts';
import { SlideRouter } from './SlideRouter';

// Main Presentation Wrapper
export const Presentation = ({ children }: { children?: React.ReactNode }) => {
  return (
    <PresentationProvider>
      <PresentationContainer />
    </PresentationProvider>
  );
};

const PresentationContainer = () => {
  const { 
    currentSlideIndex, 
    goToNextSlide, 
    goToPrevSlide, 
    isOverview, 
    isPresenting,
    goToSlide,
    totalSlides
  } = usePresentation();
  
  const containerRef = useRef<HTMLDivElement>(null);
  const [showHelp, setShowHelp] = useState(false);

  // Swipe support
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.touches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.touches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      goToNextSlide();
    } else if (isRightSwipe) {
      goToPrevSlide();
    }
  };

  // Global Key Listener for '?' or 'h' key help modal
  useEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === '?' || e.key === 'h' || e.key === 'H') {
      setShowHelp(prev => !prev);
    }
  }, undefined);

  // Wheel listener for slide navigation
  const [isScrolling, setIsScrolling] = useState(false);
  useEventListener('wheel', (e: WheelEvent) => {
    if (isOverview || isPresenting) return;
    if (isScrolling) return;
    
    if (e.deltaY > 50) {
      setIsScrolling(true);
      goToNextSlide();
      setTimeout(() => setIsScrolling(false), 800);
    } else if (e.deltaY < -50) {
      setIsScrolling(true);
      goToPrevSlide();
      setTimeout(() => setIsScrolling(false), 800);
    }
  }, undefined);

  if (isPresenting) {
    return <PresenterMode />;
  }

  if (isOverview) {
    return <OverviewGrid />;
  }

  return (
    <div 
      ref={containerRef}
      className="relative w-screen h-[100dvh] bg-near-black text-warm-white overflow-hidden flex flex-col items-center justify-center font-sans selection:bg-moss selection:text-near-black"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <AnimatePresence mode="wait">
        <SlideWrapper key={currentSlideIndex} slideIndex={currentSlideIndex} />
      </AnimatePresence>

      <ProgressIndicator onToggleHelp={() => setShowHelp(prev => !prev)} />
      
      {/* Click zones for left/right navigation */}
      <div 
        className="absolute top-0 left-0 w-1/6 h-full z-40 cursor-w-resize opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-r from-black/10 to-transparent flex items-center"
        onClick={goToPrevSlide}
      />
      <div 
        className="absolute top-0 right-0 w-1/6 h-full z-40 cursor-e-resize opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-l from-black/10 to-transparent flex items-center justify-end"
        onClick={goToNextSlide}
      />

      {/* Keyboard Shortcuts Cheatsheet Modal */}
      <AnimatePresence>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setShowHelp(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-near-black border border-white/20 p-8 rounded-3xl max-w-md w-full shadow-2xl relative"
            >
              <button 
                onClick={() => setShowHelp(false)}
                className="absolute top-6 right-6 text-stone hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-sunrise/10 border border-sunrise/30 flex items-center justify-center text-sunrise">
                  <Keyboard size={22} />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-white">Keyboard Shortcuts</h3>
                  <p className="text-xs text-stone">Navigasi cepat slide & presentasi</p>
                </div>
              </div>

              <div className="space-y-3 font-mono text-sm">
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-warm-white font-sans">Langkah / Slide Berikutnya</span>
                  <span className="px-2.5 py-1 rounded bg-sunrise/20 border border-sunrise/40 text-sunrise font-bold text-xs">➔ / Space</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-warm-white font-sans">Langkah / Slide Sebelumnya</span>
                  <span className="px-2.5 py-1 rounded bg-sunrise/20 border border-sunrise/40 text-sunrise font-bold text-xs"></span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-warm-white font-sans">Toggle Grid Overview</span>
                  <span className="px-2.5 py-1 rounded bg-white/10 text-stone text-xs">G</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-warm-white font-sans">Toggle Presenter Mode</span>
                  <span className="px-2.5 py-1 rounded bg-white/10 text-stone text-xs">P</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-warm-white font-sans">Buka / Tutup Shortcuts</span>
                  <span className="px-2.5 py-1 rounded bg-white/10 text-stone text-xs">? / H</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SlideWrapper = ({ slideIndex }: { slideIndex: number }) => {
  const slide = slides[slideIndex];
  
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 w-full h-full flex flex-col justify-center overflow-hidden"
    >
      <SlideRouter slide={slide} />
    </motion.div>
  );
};

const ProgressIndicator = ({ onToggleHelp }: { onToggleHelp: () => void }) => {
  const { currentSlideIndex, totalSlides, toggleOverview, togglePresenterMode } = usePresentation();
  const progress = ((currentSlideIndex + 1) / totalSlides) * 100;

  return (
    <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10 z-50">
      <motion.div 
        className="h-full bg-sunrise"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.3 }}
      />
      <div className="absolute bottom-4 left-6 flex items-center gap-4 z-50">
        <div className="text-xs text-stone font-mono tracking-widest uppercase">
          {currentSlideIndex + 1} / {totalSlides}
        </div>
        <button
          onClick={onToggleHelp}
          title="Keyboard Shortcuts (?)"
          className="text-stone hover:text-sunrise transition-colors flex items-center gap-1 text-xs font-mono bg-white/5 hover:bg-sunrise/10 border border-white/10 hover:border-sunrise/30 px-2 py-0.5 rounded-full"
        >
          <HelpCircle size={13} />
          <span>?</span>
        </button>
      </div>
    </div>
  );
};

const OverviewGrid = () => {
  const { totalSlides, currentSlideIndex, goToSlide } = usePresentation();

  return (
    <div className="min-h-screen w-full bg-forest text-warm-white p-8 overflow-y-auto">
      <h2 className="text-3xl font-display font-bold mb-8">Slide Overview</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {slides.map((slide, index) => (
          <div 
            key={slide.id}
            onClick={() => goToSlide(index)}
            className={clsx(
              "aspect-video rounded border flex flex-col items-center justify-center p-4 cursor-pointer hover:bg-white/5 transition-colors relative text-center",
              index === currentSlideIndex ? "border-sunrise bg-white/5" : "border-white/10"
            )}
          >
            <div className="absolute top-2 left-2 text-xs font-mono text-stone">{index + 1}</div>
            <div className="text-sm font-bold font-display line-clamp-2">{slide.title}</div>
            <div className="text-xs text-stone mt-2 uppercase tracking-wider">{slide.type}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const PresenterMode = () => {
  const { currentSlideIndex, totalSlides, goToNextSlide, goToPrevSlide, togglePresenterMode } = usePresentation();
  const currentSlide = slides[currentSlideIndex];
  const nextSlide = slides[currentSlideIndex + 1];

  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="w-screen h-screen bg-black text-white flex flex-col">
      {/* Top Bar */}
      <div className="h-12 border-b border-white/10 flex items-center justify-between px-6 bg-near-black">
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm text-sunrise">{formatTime(elapsedTime)}</span>
          <span className="text-stone text-xs">Slide {currentSlideIndex + 1} of {totalSlides}</span>
        </div>
        <button 
          onClick={togglePresenterMode}
          className="text-xs text-stone hover:text-white border border-white/10 px-3 py-1 rounded"
        >
          Exit Presenter View
        </button>
      </div>

      {/* Main Grid */}
      <div className="flex-1 grid grid-cols-3 p-6 gap-6 overflow-hidden bg-[#0a0a0a]">
        {/* Left 2 Cols: Current Slide */}
        <div className="col-span-2 flex flex-col">
          <div className="text-xs font-mono text-stone mb-2 uppercase">Current Slide</div>
          <div className="flex-1 border border-white/10 rounded-xl overflow-hidden relative bg-near-black">
            <SlideRouter slide={currentSlide} />
          </div>
        </div>

        {/* Right Col: Next Slide & Notes */}
        <div className="col-span-1 flex flex-col gap-6">
          <div className="flex-1 flex flex-col">
            <div className="text-xs font-mono text-stone mb-2 uppercase">Next Slide</div>
            <div className="flex-1 border border-white/10 rounded-xl overflow-hidden relative bg-near-black opacity-80">
              {nextSlide ? (
                <SlideRouter slide={nextSlide} />
              ) : (
                <div className="flex items-center justify-center h-full text-stone font-mono text-sm">End of presentation</div>
              )}
            </div>
          </div>

          <div className="h-1/3 border border-white/10 rounded-xl p-4 bg-near-black overflow-y-auto">
            <div className="text-xs font-mono text-sunrise mb-2 uppercase">Speaker Notes</div>
            <p className="text-sm text-warm-white font-sans leading-relaxed">
              {currentSlide.speakerNotes || "No notes for this slide."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
