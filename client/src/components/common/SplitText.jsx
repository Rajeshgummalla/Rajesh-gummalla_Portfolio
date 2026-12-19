import React from 'react';
import { motion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * Character-by-character or word-by-word masked split text reveal.
 */
const SplitText = ({
  text,
  mode = 'chars',
  delay = 0,
  stagger = 0.025,
  className = '',
  once = true,
  inView = false,
}) => {
  const tokens = mode === 'words' ? text.split(' ') : Array.from(text);

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const item = {
    hidden: { y: '115%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: { duration: 0.5, ease: EASE_OUT },
    },
  };

  const triggerProps = inView
    ? {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once, amount: 0.35 },
      }
    : {
        initial: 'hidden',
        animate: 'visible',
      };

  return (
    <motion.span
      variants={container}
      {...triggerProps}
      aria-label={text}
      className={`inline-flex flex-wrap ${className}`}
    >
      {tokens.map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span variants={item} className="inline-block">
            {token === ' ' ? '\u00A0' : token}
            {mode === 'words' && idx < tokens.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};

export default SplitText;
