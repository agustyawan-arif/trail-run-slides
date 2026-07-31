import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

type Props = {
  src?: string;
  alt: string;
  children?: React.ReactNode;
  overlay?: boolean;
};

export const FullBleedPhoto = ({ src, alt, children, overlay = true }: Props) => {
  return (
    <div className="absolute inset-0 w-full h-full bg-near-black overflow-hidden">
      {src ? (
        <motion.img
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={src}
          alt={alt}
          className="w-full h-full object-cover opacity-80"
        />
      ) : (
        // Placeholder
        <div className="w-full h-full bg-forest flex flex-col items-center justify-center opacity-80">
           <div className="border border-white/20 p-8 rounded flex flex-col items-center">
              <span className="text-white/50 uppercase tracking-widest text-sm mb-2">Placeholder</span>
              <span className="font-mono text-white/80">{alt}</span>
              <span className="text-xs text-stone mt-2">Recommended: 16:9 high resolution</span>
           </div>
        </div>
      )}
      
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-near-black via-near-black/50 to-transparent" />
      )}
      
      <div className="absolute inset-0 p-8 md:p-16 lg:p-24 flex flex-col justify-end max-w-7xl mx-auto">
        {children}
      </div>
    </div>
  );
};
