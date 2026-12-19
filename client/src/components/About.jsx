import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Code2, Server, Shield, Container } from 'lucide-react';
import SectionHeading from './common/SectionHeading';
import TiltSpotlightCard from './common/TiltSpotlightCard';
import AnimatedCounter from './common/AnimatedCounter';
import DeveloperConsole from './DeveloperConsole';
import { PROFILE } from '../data/portfolioData';

const FOCUS_CARDS = [
  {
    icon: Code2,
    title: 'React & State Architecture',
    detail: 'Reusable component systems with Redux Toolkit and Tailwind CSS.',
  },
  {
    icon: Server,
    title: 'Modular REST APIs',
    detail: 'Express.js resource modules, validation middleware, and clean error handling.',
  },
  {
    icon: Shield,
    title: 'Auth & Access Control',
    detail: 'JWT, GitHub OAuth, RBAC, IDOR protection, and immutable audit logs.',
  },
  {
    icon: Container,
    title: 'Cloud & Containers',
    detail: 'Shipping full-stack apps with Docker, Nginx, AWS, Vercel, and Render.',
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1];

const About = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const decorY = useTransform(scrollYProgress, [0, 1], [-45, 45]);
  const cardParallax = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section ref={sectionRef} id="about" className="py-20 sm:py-24 relative overflow-hidden">
      {/* Floating Decorative Parallax Accent */}
      <motion.div
        aria-hidden="true"
        style={{ y: decorY }}
        className="pointer-events-none absolute -right-28 top-1/4 w-72 h-72 rounded-full bg-primary/10 blur-[110px]"
      />

      <div className="section-container relative z-10">
        <SectionHeading
          eyebrow="About & Education"
          title="Building reliable full-stack products from schema to UI"
          subtitle="Focused on clean REST architecture, predictable state management, and practical security across every layer."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Professional Summary */}
          <TiltSpotlightCard
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            tiltMax={3}
            gradientBorder
            dashedAccent
            data-cursor="card"
            className="lg:col-span-7 rounded-3xl glass-card p-7 sm:p-8 flex flex-col justify-between group"
          >
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-text-main mb-4">
                Professional Summary
              </h3>
              <p className="text-text-muted leading-relaxed text-base">
                {PROFILE.summary}
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10">
              <div>
                <p className="text-2xl font-extrabold text-primary-light">
                  <AnimatedCounter to={8.3} decimals={1} suffix="/10" />
                </p>
                <p className="text-xs text-text-muted mt-0.5">MCA CGPA (2025)</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-text-main">
                  <AnimatedCounter to={10} suffix="+" />
                </p>
                <p className="text-xs text-text-muted mt-0.5">API Resource Modules</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-2xl font-extrabold text-text-main">
                  <AnimatedCounter to={15} suffix="+" />
                </p>
                <p className="text-xs text-text-muted mt-0.5">Reusable UI Components</p>
              </div>
            </div>
          </TiltSpotlightCard>

          {/* Education Card with Subtle Parallax */}
          <motion.div style={{ y: cardParallax }} className="lg:col-span-5 flex">
            <TiltSpotlightCard
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT }}
              tiltMax={4}
              gradientBorder
              cornerBrackets
              data-cursor="card"
              className="w-full rounded-3xl glass-card p-7 sm:p-8 flex flex-col justify-between group"
            >
              <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-primary/10 blur-2xl pointer-events-none" />

              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: -6, scale: 1.06 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary-light mb-5"
                >
                  <GraduationCap size={24} />
                </motion.div>
                <span className="font-mono text-xs uppercase tracking-wider text-primary-light">
                  Education
                </span>
                <h3 className="text-xl font-bold text-text-main mt-2">
                  {PROFILE.education.degree}
                </h3>
                <p className="text-text-muted mt-2 font-medium">
                  {PROFILE.education.institution}
                </p>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-sm">
                <div>
                  <p className="text-text-muted text-xs">Graduated</p>
                  <p className="text-text-main font-semibold mt-0.5">
                    {PROFILE.education.graduated}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-text-muted text-xs">Academic Score</p>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 font-mono text-xs font-semibold mt-0.5">
                    CGPA {PROFILE.education.cgpa}
                  </span>
                </div>
              </div>
            </TiltSpotlightCard>
          </motion.div>
        </div>

        {/* Engineering Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
          {FOCUS_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <TiltSpotlightCard
                key={card.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.07, ease: EASE_OUT }}
                whileHover={{ y: -5 }}
                tiltMax={6}
                gradientBorder
                data-cursor="card"
                className="rounded-2xl bg-bg-card/55 border border-white/10 p-5 transition-colors group"
              >
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary-light mb-4 group-hover:scale-110 group-hover:rotate-3 group-hover:border-primary/30 transition-all duration-200">
                    <Icon size={20} />
                  </div>
                  <h4 className="text-base font-bold text-text-main">{card.title}</h4>
                  <p className="mt-1.5 text-sm text-text-muted leading-relaxed">
                    {card.detail}
                  </p>
                </div>
              </TiltSpotlightCard>
            );
          })}
        </div>

        {/* Interactive Developer Terminal & Activity Grid */}
        <DeveloperConsole />
      </div>
    </section>
  );
};

export default About;
