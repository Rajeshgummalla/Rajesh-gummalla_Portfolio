import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Database, Server, ShieldCheck, Container } from 'lucide-react';
import TiltSpotlightCard from './common/TiltSpotlightCard';

const WORKFLOW_STAGES = [
  {
    step: '01',
    title: 'Schema & Transactions',
    detail:
      'MongoDB collections, Mongoose schemas, aggregation pipelines, and atomic multi-document transactions.',
    tag: 'MongoDB · Mongoose · PostgreSQL',
    icon: Database,
  },
  {
    step: '02',
    title: 'Modular REST APIs',
    detail:
      'Express.js resource modules, CRUD workflows, custom middleware, and structured error handling.',
    tag: 'Node.js · Express.js · REST',
    icon: Server,
  },
  {
    step: '03',
    title: 'Auth, RBAC & Audit Logs',
    detail:
      'JWT authentication, GitHub OAuth 2.0, role-based guards, IDOR protection, and immutable audit trails.',
    tag: 'JWT · OAuth 2.0 · RBAC',
    icon: ShieldCheck,
  },
  {
    step: '04',
    title: 'Containers & Cloud',
    detail:
      'Docker workflows, Nginx reverse proxy configs, environment management, and AWS/Vercel/Render deploys.',
    tag: 'Docker · Nginx · AWS',
    icon: Container,
  },
];

/**
 * Horizontal scroll-driven engineering workflow strip synchronized
 * cleanly with vertical page scroll.
 */
const ScrollWorkflowStrip = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const horizontalX = useTransform(scrollYProgress, [0.1, 0.9], ['4%', '-14%']);

  return (
    <section
      ref={containerRef}
      aria-label="Engineering workflow"
      className="py-12 sm:py-16 overflow-hidden relative z-10"
    >
      <div className="section-container mb-6 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-widest text-primary-light">
          End-to-End Delivery Pipeline
        </span>
        <span className="font-mono text-xs text-text-muted hidden sm:inline">
          Scroll-synced architecture flow
        </span>
      </div>

      <motion.div
        style={{ x: horizontalX }}
        className="flex gap-5 px-4 sm:px-8 lg:px-16 w-max"
      >
        {WORKFLOW_STAGES.map((stage) => {
          const Icon = stage.icon;
          return (
            <TiltSpotlightCard
              key={stage.step}
              tiltMax={4}
              gradientBorder
              data-cursor="card"
              className="w-[19rem] sm:w-[22rem] shrink-0 rounded-2xl glass-card p-6 group"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-2xl font-bold text-primary-light/80">
                    {stage.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary-light group-hover:scale-110 transition-transform">
                    <Icon size={18} />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-text-main">{stage.title}</h3>
                <p className="mt-2 text-sm text-text-muted leading-relaxed">
                  {stage.detail}
                </p>
                <div className="mt-4 pt-3 border-t border-white/10 font-mono text-[11px] text-primary-light/90">
                  {stage.tag}
                </div>
              </div>
            </TiltSpotlightCard>
          );
        })}
      </motion.div>
    </section>
  );
};

export default ScrollWorkflowStrip;
