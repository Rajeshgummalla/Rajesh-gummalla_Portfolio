import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const GLASS_SPHERES = [
  { size: 'w-12 h-12', top: '12%', right: '5%', duration: 8, delay: 0 },
  { size: 'w-8 h-8', top: '42%', left: '3%', duration: 10, delay: 1.2 },
  { size: 'w-14 h-14', top: '76%', right: '4%', duration: 11, delay: 0.6 },
];

const DIAMONDS = [
  { size: 'w-3 h-3', top: '20%', left: '14%', duration: 6.5, delay: 0.3 },
  { size: 'w-4 h-4', top: '58%', right: '11%', duration: 7.5, delay: 1.5 },
  { size: 'w-2.5 h-2.5', top: '88%', left: '18%', duration: 8.5, delay: 0.9 },
];

const PLUS_MARKS = [
  { top: '16%', left: '46%', duration: 6, delay: 0 },
  { top: '36%', right: '16%', duration: 7.5, delay: 1 },
  { top: '63%', left: '12%', duration: 8, delay: 0.5 },
  { top: '82%', right: '22%', duration: 6.8, delay: 1.4 },
];

const MINI_PARTICLES = [
  { top: '24%', left: '28%', delay: 0 },
  { top: '31%', right: '26%', delay: 0.7 },
  { top: '49%', left: '48%', delay: 1.4 },
  { top: '66%', right: '34%', delay: 0.4 },
  { top: '74%', left: '24%', delay: 1.1 },
  { top: '91%', right: '15%', delay: 1.8 },
];

/**
 * Ambient multi-depth decorative layer with floating glass spheres,
 * slowly rotating 3D wireframe cubes, diamonds, abstract rings, and plus accents.
 */
const FloatingDecorLayer = () => {
  const { scrollYProgress } = useScroll();
  const fastParallax = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const slowParallax = useTransform(scrollYProgress, [0, 1], [0, -75]);
  const reverseParallax = useTransform(scrollYProgress, [0, 1], [-40, 110]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      {/* Floating Translucent Glass Spheres */}
      <motion.div style={{ y: slowParallax }} className="absolute inset-0">
        {GLASS_SPHERES.map((sphere, idx) => (
          <motion.div
            key={`sphere-${idx}`}
            style={{ top: sphere.top, left: sphere.left, right: sphere.right }}
            animate={{ y: [-12, 14, -12], x: [-5, 6, -5] }}
            transition={{
              duration: sphere.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: sphere.delay,
            }}
            className={`hidden md:block absolute ${sphere.size} rounded-full border border-white/20 bg-gradient-to-br from-white/15 via-primary/10 to-transparent backdrop-blur-md shadow-[inset_0_1px_4px_rgba(255,255,255,0.28),0_0_24px_rgba(20,184,166,0.12)]`}
          />
        ))}
      </motion.div>

      {/* Slowly Rotating 3D Wireframe Cubes */}
      <motion.div style={{ y: fastParallax }} className="hidden lg:block absolute inset-0">
        <div
          style={{ top: '28%', left: '4%', perspective: 600 }}
          className="absolute w-10 h-10"
        >
          <motion.div
            animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            style={{ transformStyle: 'preserve-3d' }}
            className="w-full h-full relative"
          >
            <span className="absolute inset-0 border border-primary/25 bg-primary/[0.03] rounded-sm [transform:translateZ(20px)]" />
            <span className="absolute inset-0 border border-cyan-400/20 bg-cyan-400/[0.02] rounded-sm [transform:translateZ(-20px)]" />
            <span className="absolute inset-0 border border-primary/20 rounded-sm [transform:rotateY(90deg)_translateZ(20px)]" />
            <span className="absolute inset-0 border border-cyan-400/20 rounded-sm [transform:rotateX(90deg)_translateZ(20px)]" />
          </motion.div>
        </div>

        <div
          style={{ top: '71%', right: '6%', perspective: 600 }}
          className="absolute w-8 h-8"
        >
          <motion.div
            animate={{ rotateX: [360, 0], rotateY: [0, 360] }}
            transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
            style={{ transformStyle: 'preserve-3d' }}
            className="w-full h-full relative"
          >
            <span className="absolute inset-0 border border-cyan-300/25 bg-cyan-300/[0.03] rounded-sm [transform:translateZ(16px)]" />
            <span className="absolute inset-0 border border-primary/20 rounded-sm [transform:translateZ(-16px)]" />
            <span className="absolute inset-0 border border-cyan-300/20 rounded-sm [transform:rotateY(90deg)_translateZ(16px)]" />
          </motion.div>
        </div>
      </motion.div>

      {/* Floating Abstract Rings & Translucent Circles */}
      <motion.div style={{ y: reverseParallax }} className="hidden md:block absolute inset-0">
        <motion.div
          animate={{ rotate: [0, 360], scale: [1, 1.06, 1] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          style={{ top: '44%', right: '3%' }}
          className="absolute w-24 h-24 rounded-full border border-dashed border-primary/20 flex items-center justify-center"
        >
          <div className="w-12 h-12 rounded-full border border-cyan-400/25" />
        </motion.div>

        <motion.div
          animate={{ rotate: [360, 0], opacity: [0.25, 0.55, 0.25] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          style={{ top: '61%', left: '2%' }}
          className="absolute w-20 h-20 rounded-full border border-emerald-400/15"
        />
      </motion.div>

      {/* Floating Glowing Diamonds */}
      <motion.div style={{ y: fastParallax }} className="absolute inset-0">
        {DIAMONDS.map((d, idx) => (
          <motion.div
            key={`diamond-${idx}`}
            style={{ top: d.top, left: d.left, right: d.right }}
            animate={{
              y: [-8, 10, -8],
              rotate: [45, 135, 45],
              opacity: [0.3, 0.75, 0.3],
            }}
            transition={{
              duration: d.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: d.delay,
            }}
            className={`hidden sm:block absolute ${d.size} border border-primary-light/50 bg-primary/15 shadow-[0_0_12px_rgba(45,212,191,0.35)]`}
          />
        ))}
      </motion.div>

      {/* Floating Decorative Plus (+) Symbols */}
      <motion.div style={{ y: slowParallax }} className="absolute inset-0">
        {PLUS_MARKS.map((plus, idx) => (
          <motion.span
            key={`plus-${idx}`}
            style={{ top: plus.top, left: plus.left, right: plus.right }}
            animate={{
              rotate: [0, 90, 0],
              opacity: [0.18, 0.45, 0.18],
              scale: [0.9, 1.15, 0.9],
            }}
            transition={{
              duration: plus.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: plus.delay,
            }}
            className="hidden md:block absolute font-mono text-sm text-cyan-300/50 select-none"
          >
            +
          </motion.span>
        ))}
      </motion.div>

      {/* Miniature Twinkling Light Particles */}
      {MINI_PARTICLES.map((p, idx) => (
        <motion.span
          key={`mini-${idx}`}
          style={{ top: p.top, left: p.left, right: p.right }}
          animate={{ opacity: [0.15, 0.8, 0.15], scale: [0.8, 1.35, 0.8] }}
          transition={{
            duration: 3.5 + idx * 0.4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
          className="hidden sm:block absolute w-1 h-1 rounded-full bg-primary-light shadow-[0_0_8px_rgba(45,212,191,0.9)]"
        />
      ))}
    </div>
  );
};

export default FloatingDecorLayer;
