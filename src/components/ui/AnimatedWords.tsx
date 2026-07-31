import React from 'react';
import { motion, Variants } from 'framer-motion';

interface AnimatedWordsProps {
  text: string;
  delay?: number;
  className?: string;
}

export const AnimatedWords = ({ text, delay = 0, className }: AnimatedWordsProps) => {
  const words = text.split(" ");

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: delay * i },
    }),
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
    },
  };

  return (
    <motion.div
      className={className}
      style={{ overflow: "hidden", display: "flex", flexWrap: "wrap" }}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, index) => (
        <motion.span
          variants={child}
          style={{ marginRight: "0.25em" }}
          key={`${word}-${index}`}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};
