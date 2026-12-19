import React, { useState, useEffect, useCallback } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]';

/**
 * Experimental text scramble effect that decodes glyphs into the target string
 * on mount or hover without sacrificing readability.
 */
const ScrambleText = ({
  text,
  triggerOnHover = true,
  triggerOnMount = false,
  speed = 28,
  className = '',
}) => {
  const [output, setOutput] = useState(text);

  const runScramble = useCallback(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setOutput(text);
      return undefined;
    }

    let iteration = 0;
    const interval = window.setInterval(() => {
      setOutput(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );

      iteration += 0.65;
      if (iteration >= text.length) {
        window.clearInterval(interval);
        setOutput(text);
      }
    }, speed);

    return () => window.clearInterval(interval);
  }, [text, speed]);

  useEffect(() => {
    if (triggerOnMount) {
      return runScramble();
    }
    setOutput(text);
    return undefined;
  }, [triggerOnMount, runScramble, text]);

  return (
    <span
      onMouseEnter={triggerOnHover ? runScramble : undefined}
      className={className}
    >
      {output}
    </span>
  );
};

export default ScrambleText;
