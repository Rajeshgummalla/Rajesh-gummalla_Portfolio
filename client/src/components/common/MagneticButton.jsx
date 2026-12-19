import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

/**
 * Magnetic attraction wrapper with elastic hover, 3D press feedback,
 * and circular click ripple transitions.
 */
const MagneticButton = ({
  children,
  strength = 0.28,
  className = '',
  as = 'div',
  enableRipple = true,
  ...props
}) => {
  const ref = useRef(null);
  const [ripples, setRipples] = useState([]);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handlePointerDown = (e) => {
    if (!enableRipple || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const id = Date.now() + Math.random();
    const rippleX = e.clientX - rect.left;
    const rippleY = e.clientY - rect.top;
    setRipples((prev) => [...prev.slice(-2), { id, x: rippleX, y: rippleY }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id));
    }, 550);
  };

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onPointerDown={handlePointerDown}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96, y: 1 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      className={`relative inline-block overflow-hidden rounded-xl ${className}`}
      {...props}
    >
      {children}

      {/* Expanding Circular Ripple Overlay */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            aria-hidden="true"
            initial={{ scale: 0, opacity: 0.45 }}
            animate={{ scale: 4.5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.52, ease: 'easeOut' }}
            style={{
              left: r.x,
              top: r.y,
              translateX: '-50%',
              translateY: '-50%',
            }}
            className="pointer-events-none absolute w-10 h-10 rounded-full bg-white/40 z-20"
          />
        ))}
      </AnimatePresence>
    </MotionTag>
  );
};

export default MagneticButton;
