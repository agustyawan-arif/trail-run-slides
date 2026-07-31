"use client";

import React, { useRef, useState, useEffect } from 'react';
import { PresentationProvider, usePresentation } from './PresentationContext';
import { slides } from '@/data/slides';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize, LayoutGrid, MonitorPlay } from 'lucide-react';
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

  // Swipe support
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      goToNextSlide();
    }
    if (isRightSwipe) {
      goToPrevSlide();
    }
  };
  
  // Wheel scroll with debounce to prevent multiple slides advancing at once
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
  }, containerRef);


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

      <ProgressIndicator />
      
      {/* Click zones for left/right navigation */}
      <div 
        className="absolute top-0 left-0 w-1/6 h-full z-40 cursor-w-resize opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-r from-black/10 to-transparent flex items-center"
        onClick={goToPrevSlide}
      />
      <div 
        className="absolute top-0 right-0 w-1/6 h-full z-40 cursor-e-resize opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-l from-black/10 to-transparent flex items-center justify-end"
        onClick={goToNextSlide}
      />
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

const ProgressIndicator = () => {
  const { currentSlideIndex, totalSlides } = usePresentation();
  const progress = ((currentSlideIndex + 1) / totalSlides) * 100;

  return (
    <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10 z-50">
      <motion.div 
        className="h-full bg-sunrise"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.3 }}
      />
      <div className="absolute bottom-4 left-6 text-xs text-stone font-mono tracking-widest uppercase">
        {currentSlideIndex + 1} / {totalSlides}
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
          <MonitorPlay className="w-5 h-5 text-sunrise" />
          <span className="font-display font-bold tracking-widest text-sm uppercase">Presenter Mode</span>
        </div>
        <div className="font-mono text-lg text-moss">
          {formatTime(elapsedTime)}
        </div>
        <button 
          onClick={togglePresenterMode}
          className="text-xs uppercase tracking-wider bg-white/10 hover:bg-white/20 px-3 py-1 rounded"
        >
          Exit (P)
        </button>
      </div>

      <div className="flex-1 flex gap-6 p-6 overflow-hidden">
        {/* Left Column: Current & Next */}
        <div className="w-1/2 flex flex-col gap-6">
          <div className="flex-1 border border-white/10 rounded overflow-hidden relative flex flex-col bg-near-black">
             <div className="bg-white/5 px-4 py-2 border-b border-white/10 text-xs text-stone font-mono flex justify-between">
               <span>Current Slide ({currentSlideIndex + 1}/{totalSlides})</span>
             </div>
             <div className="flex-1 p-8 flex flex-col justify-center">
                <h2 className="text-4xl font-display font-bold mb-4">{currentSlide.title}</h2>
                <p className="text-xl text-stone">{currentSlide.subtitle}</p>
             </div>
          </div>
          <div className="h-1/3 border border-white/10 rounded overflow-hidden relative flex flex-col bg-near-black opacity-60">
             <div className="bg-white/5 px-4 py-2 border-b border-white/10 text-xs text-stone font-mono flex justify-between">
               <span>Next Slide</span>
             </div>
             <div className="flex-1 p-6 flex flex-col justify-center">
                {nextSlide ? (
                   <h3 className="text-2xl font-display font-bold">{nextSlide.title}</h3>
                ) : (
                   <span className="text-stone">End of presentation</span>
                )}
             </div>
          </div>
        </div>

        {/* Right Column: Notes & Controls */}
        <div className="w-1/2 flex flex-col gap-6">
          <div className="flex-1 border border-white/10 rounded bg-near-black flex flex-col">
            <div className="bg-white/5 px-4 py-2 border-b border-white/10 text-xs text-stone font-mono">
              Speaker Notes
            </div>
            <div className="p-8 text-2xl leading-relaxed text-warm-white whitespace-pre-wrap overflow-y-auto font-sans">
              {currentSlide.speakerNotes || <span className="text-stone italic">No notes for this slide.</span>}
            </div>
          </div>

          <div className="h-24 flex gap-4">
            <button 
              onClick={goToPrevSlide}
              className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded flex items-center justify-center gap-2 text-lg transition-colors"
            >
              <ChevronLeft /> Previous
            </button>
            <button 
              onClick={goToNextSlide}
              className="flex-[2] bg-moss/20 hover:bg-moss/30 text-moss border border-moss/30 rounded flex items-center justify-center gap-2 text-xl font-bold transition-colors"
            >
              Next <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
