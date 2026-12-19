import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout, Server, Database, Lock, Wrench } from 'lucide-react';
import SectionHeading from './common/SectionHeading';
import TiltSpotlightCard from './common/TiltSpotlightCard';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Server,
  databases: Database,
  security: Lock,
  tools: Wrench,
};

const FILTER_TABS = [
  { id: 'all', title: 'All Skills' },
  ...SKILL_CATEGORIES.map(({ id, title }) => ({ id, title })),
];

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section id="skills" className="py-20 sm:py-24 relative">
      <div className="section-container">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & technologies I build with"
          subtitle="Full-stack JavaScript ecosystem, database modelling, authentication security, and containerized cloud deployment."
        />

        {/* Interactive Filter Tabs with Shared Sliding Pill */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isSelected
                    ? 'text-bg-dark font-semibold'
                    : 'bg-bg-card/70 text-text-muted border border-white/10 hover:text-text-main hover:border-white/20'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skillsFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-primary shadow-lg shadow-primary/25 -z-0"
                  />
                )}
                <span className="relative z-10">{tab.title}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Floating Perspective Skill Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, index) => {
              const Icon = CATEGORY_ICONS[category.id] || Wrench;
              return (
                <TiltSpotlightCard
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  transition={{
                    type: 'spring',
                    stiffness: 250,
                    damping: 24,
                    delay: index * 0.04,
                  }}
                  whileHover={{ y: -6 }}
                  tiltMax={6}
                  gradientBorder
                  dashedAccent
                  data-cursor="card"
                  className={`rounded-3xl glass-card p-6 group transition-shadow duration-300 hover:shadow-primary/10 ${
                    visibleCategories.length === 1 ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${category.accent} opacity-60 pointer-events-none`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-3">
                      <motion.div
                        whileHover={{ rotate: 10, scale: 1.12 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                        className="w-10 h-10 rounded-xl bg-bg-dark/80 border border-white/10 flex items-center justify-center text-primary-light group-hover:border-primary/40 transition-colors"
                      >
                        <Icon size={20} />
                      </motion.div>
                      <h3 className="text-lg font-bold text-text-main">
                        {category.title}
                      </h3>
                    </div>

                    <p className="text-sm text-text-muted mb-5 leading-relaxed">
                      {category.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((skill, skillIdx) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, y: 6 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: skillIdx * 0.03 }}
                          whileHover={{ y: -3, scale: 1.05 }}
                          className="px-3 py-1.5 rounded-xl bg-bg-dark/80 border border-white/10 text-xs sm:text-sm font-medium text-slate-200 group-hover:border-primary/30 transition-colors cursor-default"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </TiltSpotlightCard>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
