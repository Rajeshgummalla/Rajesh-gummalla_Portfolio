import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';

/**
 * First-load cinematic preloader with SVG monogram draw, percentage counter,
 * and expanding iris reveal into the Hero section.
 */
const CinematicIntro = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setIsDone(true);
      onComplete?.();
      return undefined;
    }

    const controls = animate(0, 100, {
      duration: 1.05,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setProgress(Math.round(latest)),
      onComplete: () => {
        setIsExiting(true);
        setTimeout(() => {
          setIsDone(true);
          onComplete?.();
        }, 620);
      },
    });

    return () => controls.stop();
  }, [onComplete]);

  if (isDone) return null;

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: 'circle(150% at 50% 50%)' }}
          animate={
            isExiting
              ? { clipPath: 'circle(0% at 50% 50%)', opacity: 0.95 }
              : { clipPath: 'circle(150% at 50% 50%)', opacity: 1 }
          }
          transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050811] overflow-hidden select-none"
        >
          {/* Transforming Ambient Gradient Backdrop */}
          <motion.div
            animate={{
              scale: isExiting ? 1.4 : [1, 1.15, 1],
              opacity: isExiting ? 0.2 : [0.35, 0.65, 0.35],
            }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-[34rem] h-[34rem] rounded-full bg-gradient-to-tr from-primary/25 via-cyan-500/20 to-emerald-400/15 blur-[130px] pointer-events-none"
          />

          <div className="relative z-10 flex flex-col items-center text-center px-6">
            {/* Animated Monogram */}
            <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 rounded-2xl border border-primary/30 bg-primary/10 backdrop-blur-md shadow-[0_0_40px_rgba(20,184,166,0.2)]"
              />
              <svg
                viewBox="0 0 80 80"
                className="w-16 h-16 relative z-10"
                fill="none"
              >
                <motion.path
                  d="M28 22L14 40L28 58"
                  stroke="#2dd4bf"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M52 22L66 40L52 58"
                  stroke="#2dd4bf"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M45 18L35 62"
                  stroke="#f8fafc"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </div>

            {/* Brand Name & Role Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="space-y-1.5"
            >
              <p className="font-display text-lg sm:text-xl font-bold tracking-wider uppercase text-text-main">
                Ganapathi Rajesh <span className="text-primary-light">Gummalla</span>
              </p>
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-text-muted">
                Full Stack MERN Engineer
              </p>
            </motion.div>

            {/* Percentage Counter & Progress Line */}
            <div className="mt-8 w-56 sm:w-64">
              <div className="flex items-center justify-between font-mono text-xs text-text-muted mb-2">
                <span>INITIALIZING</span>
                <span className="text-primary-light font-semibold tabular-nums">
                  {progress}%
                </span>
              </div>
              <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-primary via-cyan-300 to-emerald-400 transition-[width] duration-75"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CinematicIntro;
