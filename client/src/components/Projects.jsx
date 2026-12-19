import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  X,
  FolderGit2,
} from 'lucide-react';
import SectionHeading from './common/SectionHeading';
import TiltSpotlightCard from './common/TiltSpotlightCard';
import MagneticButton from './common/MagneticButton';
import CinematicProjectVisual from './common/CinematicProjectVisual';
import { PROJECTS } from '../data/portfolioData';

const EASE_OUT = [0.22, 1, 0.36, 1];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="section-container">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Full-stack systems engineered end to end"
          subtitle="Three production-style MERN applications demonstrating transactional data modelling, role-based security, and automated deployments."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => (
            <TiltSpotlightCard
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.09, ease: EASE_OUT }}
              whileHover={{ y: -8 }}
              tiltMax={5}
              gradientBorder
              rotatingBeam
              cornerBrackets
              data-cursor="project"
              className="rounded-3xl glass-card p-6 sm:p-7 flex flex-col justify-between group hover:shadow-primary/15 transition-shadow duration-300"
            >
              <div className="relative z-10">
                {/* Cinematic Architectural Reveal Frame */}
                <CinematicProjectVisual projectId={project.id} />

                {/* Header Row */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary-light group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                    <FolderGit2 size={22} />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[11px] text-primary-light">
                    {project.badge}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <p className="font-mono text-xs text-text-muted uppercase tracking-wider">
                  {project.category}
                </p>
                <h3 className="text-2xl font-extrabold text-text-main mt-1.5 group-hover:text-primary-light transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-slate-300 mt-0.5">
                  {project.subtitle}
                </p>

                <p className="mt-4 text-sm text-text-muted leading-relaxed">
                  {project.summary}
                </p>

                {/* Metrics Strip */}
                <div className="grid grid-cols-3 gap-2 mt-5 p-3 rounded-2xl bg-bg-dark/70 border border-white/10 group-hover:border-primary/25 transition-colors">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="text-center">
                      <p className="text-sm font-bold text-text-main">
                        {metric.value}
                      </p>
                      <p className="text-[11px] text-text-muted mt-0.5">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Key Highlights Preview */}
                <ul className="mt-5 space-y-2">
                  {project.highlights.slice(0, 3).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-primary-light shrink-0 mt-0.5"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack & Actions */}
              <div className="relative z-10 mt-6 pt-5 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <MagneticButton className="flex-1">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary/15 border border-primary/30 text-primary-light text-sm font-semibold hover:bg-primary hover:text-bg-dark transition-colors"
                    >
                      <Layers size={16} />
                      Architecture
                    </button>
                  </MagneticButton>
                  <MagneticButton>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub profile`}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-text-main text-sm font-medium hover:bg-white/10 hover:border-white/25 transition-colors"
                    >
                      <Github size={16} />
                      <ArrowUpRight size={14} />
                    </a>
                  </MagneticButton>
                </div>
              </div>
            </TiltSpotlightCard>
          ))}
        </div>
      </div>

      {/* Project Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl glass-card p-6 sm:p-8 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
                <div>
                  <span className="font-mono text-xs text-primary-light uppercase tracking-wider">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-text-main mt-1">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-text-muted mt-0.5">
                    {selectedProject.subtitle}
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  aria-label="Close modal"
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-xl bg-white/5 border border-white/10 text-text-muted hover:text-text-main hover:bg-white/10 transition-colors"
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="mt-6 space-y-6">
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {selectedProject.summary}
                </p>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-primary-light mb-3">
                    Implementation &amp; Engineering Highlights
                  </h4>
                  <ul className="space-y-3">
                    {selectedProject.highlights.map((item, idx) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + idx * 0.045 }}
                        className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-primary-light shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-primary-light mb-3">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech, idx) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.16 + idx * 0.03 }}
                        className="px-3 py-1.5 rounded-xl bg-bg-dark border border-white/10 font-mono text-xs text-slate-200"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex justify-end gap-3">
                <MagneticButton>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-bg-dark font-semibold text-sm hover:bg-primary-light transition-colors"
                  >
                    <Github size={16} />
                    View GitHub Profile
                    <ArrowUpRight size={15} />
                  </a>
                </MagneticButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
