import React, { useEffect, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from 'framer-motion';

/**
 * Dual-layer custom cursor with magnetic ring states, glowing trail,
 * and automatic disabling on touch/coarse-pointer devices.
 */
const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorVariant, setCursorVariant] = useState('default');
  const [cursorLabel, setCursorLabel] = useState('');

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Crisp inner dot
  const dotX = useSpring(mouseX, { stiffness: 700, damping: 38 });
  const dotY = useSpring(mouseY, { stiffness: 700, damping: 38 });

  // Lagged outer magnetic ring
  const ringX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const ringY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  // Soft ambient trail
  const auraX = useSpring(mouseX, { stiffness: 100, damping: 24 });
  const auraY = useSpring(mouseY, { stiffness: 100, damping: 24 });

  const ambientGlow = useMotionTemplate`radial-gradient(500px circle at ${auraX}px ${auraY}px, rgba(20, 184, 166, 0.08), transparent 72%)`;

  useEffect(() => {
    const mediaFine = window.matchMedia('(pointer: fine)');
    const mediaReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncDevice = () => {
      const canUse = mediaFine.matches && !mediaReduced.matches;
      setEnabled(canUse);
      document.documentElement.classList.toggle('custom-cursor-active', canUse);
    };

    syncDevice();
    mediaFine.addEventListener('change', syncDevice);
    mediaReduced.addEventListener('change', syncDevice);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      mediaFine.removeEventListener('change', syncDevice);
      mediaReduced.removeEventListener('change', syncDevice);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      if (!(target instanceof Element)) return;

      const projectEl = target.closest('[data-cursor="project"]');
      const copyEl = target.closest('[data-cursor="copy"]');
      const cardEl = target.closest('[data-cursor="card"]');
      const interactiveEl = target.closest('a, button, [role="button"], input, textarea');

      if (projectEl) {
        setCursorVariant('project');
        setCursorLabel('EXPLORE');
      } else if (copyEl) {
        setCursorVariant('label');
        setCursorLabel('COPY');
      } else if (interactiveEl) {
        setCursorVariant('link');
        setCursorLabel('');
      } else if (cardEl) {
        setCursorVariant('card');
        setCursorLabel('');
      } else {
        setCursorVariant('default');
        setCursorLabel('');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled) return null;

  const ringSize =
    cursorVariant === 'project' || cursorVariant === 'label'
      ? 68
      : cursorVariant === 'link'
      ? 48
      : cursorVariant === 'card'
      ? 44
      : 32;

  return (
    <>
      {/* Subtle Ambient Aura */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{ background: ambientGlow }}
      />

      {/* Outer Ring / Pill */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          backgroundColor:
            cursorVariant === 'project' || cursorVariant === 'label'
              ? 'rgba(20, 184, 166, 0.2)'
              : cursorVariant === 'link'
              ? 'rgba(45, 212, 191, 0.1)'
              : 'rgba(45, 212, 191, 0)',
          borderColor:
            cursorVariant === 'link' || cursorVariant === 'project' || cursorVariant === 'label'
              ? 'rgba(45, 212, 191, 0.75)'
              : 'rgba(45, 212, 191, 0.4)',
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        className="pointer-events-none fixed top-0 left-0 z-[95] rounded-full border backdrop-blur-[1px] flex items-center justify-center"
      >
        <AnimatePresence>
          {cursorLabel && (
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              className="font-mono text-[10px] font-bold tracking-widest text-primary-light"
            >
              {cursorLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Precision Inner Dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: cursorVariant === 'project' || cursorVariant === 'label' ? 0 : cursorVariant === 'link' ? 0.6 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
        className="pointer-events-none fixed top-0 left-0 z-[96] w-2 h-2 rounded-full bg-primary-light shadow-[0_0_10px_rgba(45,212,191,0.9)]"
      />
    </>
  );
};

export default CustomCursor;
