import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Activity, Cpu, CheckCircle2 } from 'lucide-react';
import TiltSpotlightCard from './common/TiltSpotlightCard';
import { PROFILE } from '../data/portfolioData';

const COMMANDS = [
  {
    id: 'whoami',
    cmd: 'whoami --profile',
    lines: [
      `name:      "${PROFILE.name}"`,
      `role:      "${PROFILE.role}"`,
      `education: "${PROFILE.education.degree} (${PROFILE.education.graduated}, CGPA ${PROFILE.education.cgpa})"`,
      `location:  "${PROFILE.location}"`,
      `status:    "Open to Full Stack MERN opportunities"`,
    ],
  },
  {
    id: 'stack',
    cmd: 'cat stack.config.json',
    lines: [
      '{',
      '  "frontend": ["React 19", "JavaScript (ES6+)", "Redux Toolkit", "Tailwind CSS"],',
      '  "backend":  ["Node.js", "Express.js", "REST APIs", "Middleware"],',
      '  "data":     ["MongoDB", "Mongoose", "PostgreSQL"],',
      '  "security": ["JWT", "OAuth 2.0", "GitHub OAuth", "RBAC"],',
      '  "devops":   ["Git", "Docker", "Nginx", "AWS", "Vercel", "Render"]',
      '}',
    ],
  },
  {
    id: 'projects',
    cmd: 'git log --projects --oneline',
    lines: [
      'feat(retailflow):  10 REST modules, 7 collections, MongoDB transactions, CSV export',
      'feat(servicedesk): RBAC (Admin/Tech/Employee), IDOR protection, immutable audit logs',
      'feat(deployx):     GitHub OAuth, env config, build logs, 15+ components, Docker/Nginx',
    ],
  },
];

// Deterministic 7x16 contribution matrix pattern
const ACTIVITY_GRID = Array.from({ length: 16 }, (_, col) =>
  Array.from({ length: 7 }, (_, row) => {
    const score = ((col * 7 + row * 3) % 5);
    return score;
  })
);

const LEVEL_COLORS = [
  'bg-white/[0.04]',
  'bg-primary/20',
  'bg-primary/40',
  'bg-primary/65',
  'bg-primary-light/90',
];

/**
 * Interactive developer console combining a live-typing terminal,
 * system status indicator, and animated contribution-style activity grid.
 */
const DeveloperConsole = () => {
  const [activeCmdId, setActiveCmdId] = useState('whoami');
  const [typedCmd, setTypedCmd] = useState('');

  const activeCommand = COMMANDS.find((c) => c.id === activeCmdId) || COMMANDS[0];

  useEffect(() => {
    setTypedCmd('');
    let idx = 0;
    const target = activeCommand.cmd;
    const timer = window.setInterval(() => {
      idx += 1;
      setTypedCmd(target.slice(0, idx));
      if (idx >= target.length) {
        window.clearInterval(timer);
      }
    }, 28);

    return () => window.clearInterval(timer);
  }, [activeCommand.cmd]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
      {/* Interactive Live Terminal */}
      <TiltSpotlightCard
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        tiltMax={3}
        gradientBorder
        rotatingBeam
        className="lg:col-span-7 rounded-3xl glass-card p-6 group"
      >
        <div className="relative z-10">
          {/* Terminal Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <Terminal size={16} className="text-primary-light" />
              <span className="font-mono text-xs text-text-main font-semibold">
                rajesh@mern-env:~/portfolio
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {COMMANDS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveCmdId(item.id)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition-colors ${
                    activeCmdId === item.id
                      ? 'bg-primary text-bg-dark font-semibold'
                      : 'bg-white/5 text-text-muted hover:text-text-main hover:bg-white/10'
                  }`}
                >
                  {item.id}
                </button>
              ))}
            </div>
          </div>

          {/* Typed Command Line + Blinking Cursor */}
          <div className="font-mono text-xs sm:text-sm text-primary-light mb-3 flex items-center gap-2">
            <span className="text-emerald-400">$</span>
            <span>{typedCmd}</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
              className="inline-block w-2 h-4 bg-primary-light align-middle"
            />
          </div>

          {/* Animated Output Block */}
          <AnimatePresence mode="wait">
            <motion.pre
              key={activeCommand.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="font-mono text-xs text-slate-300 bg-bg-dark/75 border border-white/10 rounded-2xl p-4 overflow-x-auto leading-relaxed"
            >
              {activeCommand.lines.map((line, i) => (
                <motion.div
                  key={`${activeCommand.id}-${i}`}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  {line}
                </motion.div>
              ))}
            </motion.pre>
          </AnimatePresence>
        </div>
      </TiltSpotlightCard>

      {/* Contribution Activity & System Status */}
      <TiltSpotlightCard
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.08 }}
        tiltMax={3}
        gradientBorder
        cornerBrackets
        className="lg:col-span-5 rounded-3xl glass-card p-6 flex flex-col justify-between group"
      >
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity size={16} className="text-primary-light" />
              <span className="font-mono text-xs font-semibold text-text-main uppercase tracking-wider">
                Engineering Activity
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 font-mono text-[10px] text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              SYSTEM ONLINE
            </span>
          </div>

          {/* Animated GitHub-Style Contribution Grid */}
          <div className="p-3.5 rounded-2xl bg-bg-dark/75 border border-white/10 overflow-x-auto">
            <div className="flex gap-1.5 min-w-max justify-between">
              {ACTIVITY_GRID.map((col, colIdx) => (
                <div key={`col-${colIdx}`} className="flex flex-col gap-1.5">
                  {col.map((level, rowIdx) => (
                    <motion.span
                      key={`cell-${colIdx}-${rowIdx}`}
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: (colIdx * 0.025) + (rowIdx * 0.015),
                        duration: 0.25,
                      }}
                      whileHover={{ scale: 1.35 }}
                      className={`w-3 h-3 rounded-[3px] ${LEVEL_COLORS[level]} transition-transform`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live System Status Footer */}
        <div className="relative z-10 mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-text-muted">
          <span className="inline-flex items-center gap-1.5 text-slate-300">
            <Cpu size={14} className="text-primary-light" />
            3 MERN Apps Active
          </span>
          <span className="inline-flex items-center gap-1.5 text-emerald-300">
            <CheckCircle2 size={14} />
            REST · JWT · Docker
          </span>
        </div>
      </TiltSpotlightCard>
    </div>
  );
};

export default DeveloperConsole;
