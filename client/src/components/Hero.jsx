import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  Database,
  Layers,
  Sparkles,
  Code2,
  Container,
  ChevronDown,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import ParticleCanvas from './common/ParticleCanvas';
import SplitText from './common/SplitText';
import ScrambleText from './common/ScrambleText';
import MagneticButton from './common/MagneticButton';
import TiltSpotlightCard from './common/TiltSpotlightCard';

const STACK_PILLS = ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redux Toolkit', 'Docker'];
const ROLE_HIGHLIGHTS = [
  'MERN Stack & REST APIs',
  'MongoDB Transactions & RBAC',
  'Docker, Nginx & AWS Workflows',
];
const EASE_OUT = [0.22, 1, 0.36, 1];

const Hero = () => {
  const sectionRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLE_HIGHLIGHTS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  // Scroll-linked parallax for orbs, floating badges & snapshot card
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const orbTopY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const cardParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  // Subtle mouse-responsive parallax for floating 3D developer badges
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const floatLeftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), {
    stiffness: 140,
    damping: 20,
  });
  const floatLeftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-14, 14]), {
    stiffness: 140,
    damping: 20,
  });
  const floatRightX = useSpring(useTransform(mouseX, [-0.5, 0.5], [18, -18]), {
    stiffness: 140,
    damping: 20,
  });
  const floatRightY = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), {
    stiffness: 140,
    damping: 20,
  });

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-24 overflow-hidden"
    >
      {/* Interactive Particle Constellation + Animated Grid + Atmospheric Glows */}
      <ParticleCanvas />
      <motion.div
        aria-hidden="true"
        animate={{ backgroundPosition: ['0px 0px', '40px 40px'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: orbTopY }}
        animate={{ scale: [1, 1.09, 1], opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 left-1/4 w-[28rem] h-[28rem] bg-primary/15 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: orbBottomY }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.65, 0.95, 0.65] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-0 right-1/5 w-[24rem] h-[24rem] bg-cyan-500/12 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="section-container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Split-Text Cinematic Headline & Magnetic CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-xs sm:text-sm font-medium backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              Open to Junior Full Stack Developer Roles
            </motion.div>

            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-main leading-[1.08]">
                <SplitText text="Ganapathi Rajesh" mode="chars" stagger={0.02} />{' '}
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35, ease: EASE_OUT }}
                  className="inline-block bg-gradient-to-r from-primary-light via-cyan-300 to-emerald-300 bg-[length:200%_auto] animate-gradient-x bg-clip-text text-transparent"
                >
                  Gummalla
                </motion.span>
              </h1>

              <div className="mt-4 text-xl sm:text-2xl font-semibold text-slate-300 flex flex-wrap items-center gap-x-2">
                <span>{PROFILE.role} ·</span>
                <span className="relative inline-flex h-8 overflow-hidden align-bottom min-w-[260px]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROLE_HIGHLIGHTS[roleIndex]}
                      initial={{ y: '100%', opacity: 0, rotateX: -45 }}
                      animate={{ y: '0%', opacity: 1, rotateX: 0 }}
                      exit={{ y: '-100%', opacity: 0, rotateX: 45 }}
                      transition={{ duration: 0.45, ease: EASE_OUT }}
                      className="inline-block text-primary-light"
                    >
                      {ROLE_HIGHLIGHTS[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: EASE_OUT }}
              className="text-base sm:text-lg text-text-muted max-w-2xl leading-relaxed"
            >
              MCA 2025 graduate building end-to-end web applications with{' '}
              <span className="text-text-main font-medium">React.js</span>,{' '}
              <span className="text-text-main font-medium">Node.js</span>,{' '}
              <span className="text-text-main font-medium">Express.js</span>, and{' '}
              <span className="text-text-main font-medium">MongoDB</span>—with JWT auth,
              GitHub OAuth, RBAC, and Dockerized deployments.
            </motion.p>

            {/* Interactive Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.52, ease: EASE_OUT }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-bg-dark font-semibold text-sm sm:text-base hover:bg-primary-light transition-colors shadow-lg shadow-primary/25 group"
                >
                  <span className="relative inline-block overflow-hidden h-5">
                    <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                      Explore Projects
                    </span>
                    <span
                      aria-hidden="true"
                      className="block transition-transform duration-300 group-hover:-translate-y-full"
                    >
                      Explore Projects
                    </span>
                  </span>
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-text-main font-semibold text-sm sm:text-base hover:bg-white/10 hover:border-primary/40 transition-colors backdrop-blur-md"
                >
                  Get in Touch
                </a>
              </MagneticButton>
            </motion.div>

            {/* Quick Links & Location */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.62, ease: EASE_OUT }}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 text-sm text-text-muted"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} className="text-primary-light" />
                {PROFILE.location}
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-primary-light transition-colors"
              >
                <Github size={16} />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-primary-light transition-colors"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-primary-light transition-colors"
              >
                <Mail size={16} />
                {PROFILE.email}
              </a>
            </motion.div>
          </div>

          {/* Right Column: 3D Perspective Snapshot Card + Floating Glassmorphic Dev Objects */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: EASE_OUT }}
            style={{ y: cardParallaxY }}
            className="lg:col-span-5 relative"
          >
            {/* Floating 3D Developer Badge 1 (Top-Left) */}
            <motion.div
              aria-hidden="true"
              style={{ x: floatLeftX, y: floatLeftY }}
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-bg-card/85 backdrop-blur-xl border border-primary/30 shadow-xl shadow-black/40 absolute -top-5 -left-6 z-20"
            >
              <span className="w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center text-primary-light">
                <Code2 size={15} />
              </span>
              <span className="font-mono text-xs text-text-main">MERN Stack</span>
            </motion.div>

            {/* Floating 3D Developer Badge 2 (Bottom-Right) */}
            <motion.div
              aria-hidden="true"
              style={{ x: floatRightX, y: floatRightY }}
              animate={{ rotate: [2, -2, 2] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-bg-card/85 backdrop-blur-xl border border-cyan-400/30 shadow-xl shadow-black/40 absolute -bottom-5 -right-4 z-20"
            >
              <span className="w-7 h-7 rounded-lg bg-cyan-500/15 flex items-center justify-center text-cyan-300">
                <Container size={15} />
              </span>
              <span className="font-mono text-xs text-text-main">Docker · AWS</span>
            </motion.div>

            <TiltSpotlightCard
              tiltMax={7}
              gradientBorder
              rotatingBeam
              cornerBrackets
              data-cursor="card"
              className="rounded-3xl glass-card p-6 sm:p-7 group hover:shadow-primary/15 transition-shadow duration-300"
            >
              <div className="relative z-10">
                {/* Window Chrome */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-xs text-text-muted">
                    <ScrambleText text="developer.profile.json" />
                  </span>
                </div>

                {/* Quick Engineering Metrics */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="rounded-2xl bg-bg-dark/70 border border-white/10 p-4"
                  >
                    <div className="flex items-center gap-2 text-primary-light mb-1.5">
                      <Layers size={16} />
                      <span className="text-xs font-mono uppercase tracking-wider">Projects</span>
                    </div>
                    <p className="text-2xl font-bold text-text-main">3 Full-Stack</p>
                    <p className="text-xs text-text-muted mt-0.5">MERN &amp; DevOps apps</p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -2 }}
                    className="rounded-2xl bg-bg-dark/70 border border-white/10 p-4"
                  >
                    <div className="flex items-center gap-2 text-primary-light mb-1.5">
                      <Sparkles size={16} />
                      <span className="text-xs font-mono uppercase tracking-wider">Education</span>
                    </div>
                    <p className="text-2xl font-bold text-text-main">MCA 2025</p>
                    <p className="text-xs text-text-muted mt-0.5">CGPA: 8.3 / 10</p>
                  </motion.div>
                </div>

                {/* Architecture Focus List */}
                <div className="space-y-3 mb-6">
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-primary/25 transition-colors"
                  >
                    <Database size={18} className="text-primary-light shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-text-main">
                        MongoDB Transactions &amp; Aggregations
                      </p>
                      <p className="text-xs text-text-muted">
                        Atomic inventory workflows &amp; analytics pipelines
                      </p>
                    </div>
                  </motion.div>
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-primary/25 transition-colors"
                  >
                    <ShieldCheck size={18} className="text-primary-light shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-text-main">
                        JWT, GitHub OAuth &amp; RBAC Security
                      </p>
                      <p className="text-xs text-text-muted">
                        Multi-role guards, IDOR protection &amp; audit trails
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Core Stack Pills */}
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted mb-2.5">
                    Core Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {STACK_PILLS.map((tech, idx) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.45 + idx * 0.05 }}
                        whileHover={{ y: -2, scale: 1.05 }}
                        className="px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 text-primary-light font-mono text-xs cursor-default"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </TiltSpotlightCard>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted hover:text-primary-light transition-colors z-10"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
          Scroll
        </span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center p-1">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 rounded-full bg-primary-light"
          />
        </div>
        <motion.span
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={14} />
        </motion.span>
      </motion.a>
    </section>
  );
};

export default Hero;
