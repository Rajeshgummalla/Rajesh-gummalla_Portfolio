import React from 'react';
import { motion } from 'framer-motion';
import SplitText from './SplitText';

const SectionHeading = ({ eyebrow, title, subtitle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 md:mb-14"
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-light font-mono text-xs uppercase tracking-wider mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-primary-light animate-pulse" />
        {eyebrow}
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-text-main tracking-tight leading-tight">
        <SplitText text={title} mode="words" inView stagger={0.04} />
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-text-muted max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
