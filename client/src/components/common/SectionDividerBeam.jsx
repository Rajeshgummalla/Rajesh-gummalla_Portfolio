import React from 'react';
import { motion } from 'framer-motion';

/**
 * Cinematic section divider featuring a soft radial halo and a flowing light beam.
 */
const SectionDividerBeam = ({ className = '' }) => {
  return (
    <div
      aria-hidden="true"
      className={`section-container relative py-4 flex items-center justify-center overflow-hidden ${className}`}
    >
      <div className="relative w-full h-px bg-gradient-to-r from-transparent via-white/15 to-transparent overflow-hidden">
        <div className="w-1/4 h-full bg-gradient-to-r from-transparent via-primary-light to-transparent animate-beam-slide opacity-75" />
      </div>

      {/* Subtle Center Glowing Node */}
      <motion.span
        animate={{ scale: [1, 1.35, 1], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-2 h-2 rotate-45 bg-primary-light/80 border border-cyan-200/70 shadow-[0_0_12px_rgba(45,212,191,0.85)]"
      />
    </div>
  );
};

export default SectionDividerBeam;
