import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const BLUEPRINTS = {
  retailflow: {
    label: 'TXN PIPELINE · 10 MODULES',
    nodes: ['Client', 'JWT Guard', 'MongoDB Txn', 'CSV Export'],
    accent: 'from-teal-500/25 via-emerald-500/10 to-cyan-500/20',
  },
  servicedesk: {
    label: 'RBAC + AUDIT · AGGREGATION',
    nodes: ['Roles (3)', 'IDOR Guard', 'Immutable Log', 'Analytics'],
    accent: 'from-cyan-500/25 via-sky-500/10 to-teal-500/20',
  },
  deployx: {
    label: 'CI/CD FLOW · DOCKER & AWS',
    nodes: ['GitHub OAuth', 'Env Config', 'Build Logs', 'Docker/Nginx'],
    accent: 'from-emerald-500/25 via-teal-500/10 to-indigo-500/20',
  },
};

/**
 * Cinematic project architecture visual frame featuring clip-path reveal,
 * grayscale-to-color hover transition, zoom, and cursor-responsive parallax.
 */
const CinematicProjectVisual = ({ projectId }) => {
  const frameRef = useRef(null);
  const config = BLUEPRINTS[projectId] || BLUEPRINTS.retailflow;

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const shiftX = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 20,
  });
  const shiftY = useSpring(useTransform(py, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 20,
  });

  const handleMove = (e) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      ref={frameRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ clipPath: 'inset(0 100% 0 0 round 16px)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0 0% 0 0 round 16px)', opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-32 rounded-2xl border border-white/10 bg-bg-dark/80 overflow-hidden mb-5 grayscale group-hover:grayscale-0 transition-all duration-500"
    >
      {/* Zooming Atmospheric Gradient Layer */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${config.accent} opacity-75 group-hover:scale-110 transition-transform duration-500`}
      />
      <div className="absolute inset-0 bg-grid-pattern opacity-45" />

      {/* Cursor-Responsive Architectural Node Diagram */}
      <motion.div
        style={{ x: shiftX, y: shiftY }}
        className="relative z-10 h-full flex flex-col justify-between p-3.5 group-hover:scale-[1.03] transition-transform duration-500"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-wider text-primary-light uppercase">
            {config.label}
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
        </div>

        <div className="flex items-center justify-between gap-1.5">
          {config.nodes.map((node, idx) => (
            <React.Fragment key={node}>
              <div className="px-2 py-1.5 rounded-lg bg-bg-card/90 border border-white/15 text-[10px] font-mono text-slate-200 truncate text-center flex-1">
                {node}
              </div>
              {idx < config.nodes.length - 1 && (
                <span className="text-primary-light/70 font-mono text-xs shrink-0">
                  →
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CinematicProjectVisual;
