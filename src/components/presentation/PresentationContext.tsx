"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { slides } from '@/data/slides';
import { useEventListener } from 'usehooks-ts';

type PresentationContextType = {
  currentSlideIndex: number;
  goToNextSlide: () => void;
  goToPrevSlide: () => void;
  goToSlide: (index: number) => void;
  isPresenting: boolean;
  togglePresenterMode: () => void;
  isOverview: boolean;
  toggleOverview: () => void;
  isFullscreen: boolean;
  toggleFullscreen: () => void;
  totalSlides: number;
};

const PresentationContext = createContext<PresentationContextType | undefined>(undefined);

export const PresentationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPresenting, setIsPresenting] = useState(false);
  const [isOverview, setIsOverview] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const totalSlides = slides.length;

  // Sync from hash on mount
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const idx = parseInt(hash, 10);
      if (!isNaN(idx) && idx >= 0 && idx < totalSlides) {
        setCurrentSlideIndex(idx);
      }
    }
  }, [totalSlides]);

  // Sync to hash when index changes
  useEffect(() => {
    window.history.replaceState(null, '', `#${currentSlideIndex}`);
  }, [currentSlideIndex]);

  const goToNextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => Math.min(prev + 1, totalSlides - 1));
  }, [totalSlides]);

  const goToPrevSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < totalSlides) {
      setCurrentSlideIndex(index);
      setIsOverview(false);
    }
  }, [totalSlides]);

  const togglePresenterMode = useCallback(() => {
    setIsPresenting((prev) => !prev);
  }, []);

  const toggleOverview = useCallback(() => {
    setIsOverview((prev) => !prev);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Keyboard Navigation
  useEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight' || event.key === ' ' || event.key === 'PageDown') {
      event.preventDefault();
      goToNextSlide();
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      goToPrevSlide();
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToSlide(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goToSlide(totalSlides - 1);
    } else if (event.key === 'Escape') {
      if (isFullscreen) {
        // let the browser handle exiting fullscreen, or toggle overview if not fullscreen
      } else {
        event.preventDefault();
        toggleOverview();
      }
    } else if (event.key === 'f' || event.key === 'F') {
      event.preventDefault();
      toggleFullscreen();
    } else if (event.key === 'p' || event.key === 'P') {
      event.preventDefault();
      togglePresenterMode();
    }
  });

  return (
    <PresentationContext.Provider
      value={{
        currentSlideIndex,
        goToNextSlide,
        goToPrevSlide,
        goToSlide,
        isPresenting,
        togglePresenterMode,
        isOverview,
        toggleOverview,
        isFullscreen,
        toggleFullscreen,
        totalSlides,
      }}
    >
      {children}
    </PresentationContext.Provider>
  );
};

export const usePresentation = () => {
  const context = useContext(PresentationContext);
  if (context === undefined) {
    throw new Error('usePresentation must be used within a PresentationProvider');
  }
  return context;
};
