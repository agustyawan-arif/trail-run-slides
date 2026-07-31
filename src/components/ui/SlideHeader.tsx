import React from 'react';
import { motion } from 'framer-motion';

export const SlideHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => {
  return (
    <div className="mb-12 flex flex-col items-start max-w-4xl">
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-4xl md:text-6xl font-display font-bold leading-tight"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-xl md:text-2xl mt-4 text-stone font-sans"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};
