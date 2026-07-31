import React from 'react';
import { motion } from 'framer-motion';

interface StepDotsProps {
  current: number; // 1-indexed active step (0 means intro)
  total: number;   // total steps in slide
  className?: string;
}

export const StepDots = ({ current, total, className }: StepDotsProps) => {
  if (total <= 1) return null;

  return (
    <div className={`flex items-center justify-center gap-2 py-2 pointer-events-none ${className || ''}`}>
      {Array.from({ length: total }).map((_, index) => {
        const stepNum = index + 1;
        const isActive = current === stepNum;
        const isPassed = current > stepNum;

        return (
          <motion.div
            key={index}
            initial={false}
            animate={{
              width: isActive ? 24 : 8,
              backgroundColor: isActive
                ? "var(--color-sunrise, #f28c52)"
                : isPassed
                ? "rgba(242, 140, 82, 0.4)"
                : "rgba(255, 255, 255, 0.2)",
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="h-2 rounded-full"
          />
        );
      })}
    </div>
  );
};
