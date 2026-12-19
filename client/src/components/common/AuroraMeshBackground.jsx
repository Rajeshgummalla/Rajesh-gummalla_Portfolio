import React, { useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const FLOATING_SYMBOLS = [
  { text: '</>', top: '14%', left: '8%', depth: 0.4, delay: 0 },
  { text: '{ }', top: '26%', right: '7%', depth: -0.5, delay: 0.8 },
  { text: '=>', top: '52%', left: '5%', depth: 0.6, delay: 1.4 },
  { text: '0x2A', top: '68%', right: '8%', depth: -0.4, delay: 0.5 },
  { text: 'async', top: '84%', left: '10%', depth: 0.35, delay: 1.1 },
];

/**
 * Multi-layered atmospheric backdrop featuring Aurora Borealis mesh gradients,
 * dynamic SVG film grain, scroll-linked 3D geometric rings, and floating code symbols.
 */
const AuroraMeshBackground = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 24 });

  const meshShiftX = useTransform(smoothX, [-0.5, 0.5], [-28, 28]);
  const meshShiftY = useTransform(smoothY, [-0.5, 0.5], [-22, 22]);

  const { scrollYProgress } = useScroll();
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const symbolParallax = useTransform(scrollYProgress, [0, 1], [0, -110]);

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [mouseX, mouseY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Aurora Borealis / Liquid Mesh Layer */}
      <motion.div
        style={{ x: meshShiftX, y: meshShiftY }}
        className="absolute inset-0"
      >
        <motion.div
          animate={{
            scale: [1, 1.18, 0.96, 1],
            rotate: [0, 22, -12, 0],
            borderRadius: ['40% 60% 65% 35%', '60% 40% 35% 65%', '45% 55% 50% 50%', '40% 60% 65% 35%'],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-44 -left-32 w-[42rem] h-[34rem] bg-gradient-to-tr from-teal-500/12 via-cyan-400/10 to-emerald-400/10 blur-[130px]"
        />

        <motion.div
          animate={{
            scale: [1.05, 0.92, 1.14, 1.05],
            rotate: [0, -25, 18, 0],
          }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-1/3 -right-40 w-[38rem] h-[38rem] bg-gradient-to-bl from-indigo-500/10 via-cyan-500/10 to-teal-400/10 blur-[140px] rounded-full"
        />

        <motion.div
          animate={{
            x: [0, 45, -35, 0],
            y: [0, -30, 25, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-40 left-1/3 w-[36rem] h-[28rem] bg-gradient-to-r from-emerald-500/10 via-teal-400/10 to-sky-500/8 blur-[135px] rounded-full"
        />
      </motion.div>

      {/* Scroll-Rotating Abstract 3D Wireframe Rings */}
      <motion.div
        style={{ rotate: ringRotate }}
        className="hidden lg:block absolute top-[18%] right-[10%] w-64 h-64 rounded-full border border-primary/10 border-dashed opacity-60"
      />
      <motion.div
        style={{ rotate: useTransform(scrollYProgress, [0, 1], [45, -135]) }}
        className="hidden lg:block absolute bottom-[16%] left-[6%] w-52 h-52 rounded-3xl border border-cyan-400/10 opacity-50"
      />

      {/* Floating Programming Symbols */}
      <motion.div style={{ y: symbolParallax }} className="absolute inset-0">
        {FLOATING_SYMBOLS.map((item) => (
          <motion.span
            key={item.text}
            style={{
              top: item.top,
              left: item.left,
              right: item.right,
            }}
            animate={{
              y: [-8, 10, -8],
              opacity: [0.14, 0.3, 0.14],
            }}
            transition={{
              duration: 7 + item.delay,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: item.delay,
            }}
            className="hidden md:block absolute font-mono text-xs tracking-widest text-primary-light/30 select-none"
          >
            {item.text}
          </motion.span>
        ))}
      </motion.div>

      {/* Dynamic Subtle Film Grain / Noise Texture */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.035] mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="portfolio-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#portfolio-noise)" />
      </svg>
    </div>
  );
};

export default AuroraMeshBackground;
