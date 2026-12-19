import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

/**
 * Unified 3D perspective-tilt card with pointer-tracking radial spotlight,
 * holographic glass reflection sheen, and animated gradient border on hover.
 */
const TiltSpotlightCard = ({
  children,
  className = '',
  spotlightColor = 'rgba(45, 212, 191, 0.14)',
  tiltMax = 5,
  enableTilt = true,
  gradientBorder = false,
  holographic = true,
  cornerBrackets = false,
  rotatingBeam = false,
  dashedAccent = false,
  ...motionProps
}) => {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const rotateX = useSpring(useTransform(normY, [-0.5, 0.5], [tiltMax, -tiltMax]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-tiltMax, tiltMax]), {
    stiffness: 220,
    damping: 22,
  });

  const sheenPercent = useSpring(useTransform(normX, [-0.5, 0.5], [15, 85]), {
    stiffness: 180,
    damping: 24,
  });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    mouseX.set(relX);
    mouseY.set(relY);

    if (enableTilt) {
      normX.set(relX / rect.width - 0.5);
      normY.set(relY / rect.height - 0.5);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(-999);
    mouseY.set(-999);
    normX.set(0);
    normY.set(0);
  };

  const background = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 70%)`;
  const holoSheen = useMotionTemplate`linear-gradient(115deg, transparent calc(${sheenPercent}% - 22%), rgba(45, 212, 191, 0.08) calc(${sheenPercent}% - 4%), rgba(56, 189, 248, 0.1) ${sheenPercent}%, rgba(255, 255, 255, 0.05) calc(${sheenPercent}% + 6%), transparent calc(${sheenPercent}% + 22%))`;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        enableTilt
          ? { rotateX, rotateY, transformPerspective: 1000, transformStyle: 'preserve-3d' }
          : undefined
      }
      className={`relative overflow-hidden ${className}`}
      {...motionProps}
    >
      {/* Animated Gradient Border Accent on Hover */}
      {gradientBorder && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-primary/65 via-cyan-300/55 to-emerald-400/65 bg-[length:200%_auto] group-hover:animate-gradient-x"
          style={{
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      )}

      {/* Flowing Conic Light Beam Around Border */}
      {rotatingBeam && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        >
          <div
            className="absolute -inset-[120%] animate-border-spin"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg 280deg, rgba(45,212,191,0.85) 325deg, rgba(34,211,238,0.65) 345deg, transparent 360deg)',
            }}
          />
        </div>
      )}

      {/* Subtle Dashed Inner Frame Accent */}
      {dashedAccent && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-[inherit] border border-dashed border-primary/15 group-hover:border-primary/35 transition-colors duration-300"
        />
      )}

      {/* Animated Glowing Corner Brackets */}
      {cornerBrackets && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
          <span className="absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 border-primary-light/40 rounded-tl-md transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-primary-light" />
          <span className="absolute top-3 right-3 w-3.5 h-3.5 border-t-2 border-r-2 border-primary-light/40 rounded-tr-md transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-primary-light" />
          <span className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b-2 border-l-2 border-primary-light/40 rounded-bl-md transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-primary-light" />
          <span className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 border-primary-light/40 rounded-br-md transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-primary-light" />
        </div>
      )}

      {/* Holographic Glass Reflection Sweep */}
      {holographic && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: holoSheen }}
        />
      )}

      {/* Pointer Spotlight Overlay */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background }}
      />

      {children}
    </motion.div>
  );
};

export default TiltSpotlightCard;
