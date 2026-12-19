import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const TOP_TRACK = [
  'MERN ARCHITECTURE',
  'RESTFUL APIS',
  'MONGODB TRANSACTIONS',
  'JWT & GITHUB OAUTH',
  'DOCKER & AWS',
];

const BOTTOM_TRACK = [
  'REACT 19',
  'REDUX TOOLKIT',
  'NODE.JS & EXPRESS.JS',
  'POSTGRESQL',
  'RBAC SECURITY',
];

/**
 * Scroll-synchronized dual-track kinetic outline typography banner.
 */
const KineticMarquee = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ['6%', '-18%']);
  const xRight = useTransform(scrollYProgress, [0, 1], ['-18%', '6%']);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="py-10 sm:py-12 overflow-hidden border-y border-white/5 bg-bg-card/20 select-none relative z-10"
    >
      <motion.div
        style={{ x: xLeft }}
        className="flex items-center gap-8 whitespace-nowrap mb-3"
      >
        {[...TOP_TRACK, ...TOP_TRACK].map((word, idx) => (
          <span
            key={`top-${word}-${idx}`}
            className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-transparent transition-colors duration-300"
            style={{ WebkitTextStroke: '1px rgba(45, 212, 191, 0.3)' }}
          >
            {word} <span className="text-primary/30 mx-2">·</span>
          </span>
        ))}
      </motion.div>

      <motion.div
        style={{ x: xRight }}
        className="flex items-center gap-8 whitespace-nowrap"
      >
        {[...BOTTOM_TRACK, ...BOTTOM_TRACK].map((word, idx) => (
          <span
            key={`bot-${word}-${idx}`}
            className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-white/[0.08]"
          >
            {word} <span className="text-cyan-400/25 mx-2">/</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default KineticMarquee;
