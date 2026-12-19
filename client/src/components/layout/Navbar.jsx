import React, { useState, useEffect } from 'react';
import { Terminal, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from '../common/MagneticButton';

const NAV_LINKS = [
  { id: 'about', name: 'About', href: '#about' },
  { id: 'skills', name: 'Skills', href: '#skills' },
  { id: 'projects', name: 'Projects', href: '#projects' },
  { id: 'contact', name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      if (window.scrollY < 260) {
        setActiveSection('');
        return;
      }

      const scrollOffset = window.scrollY + 180;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollOffset) {
          setActiveSection(NAV_LINKS[i].id);
          return;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="section-container">
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 transition-all duration-300 ${
            scrolled
              ? 'py-3 bg-bg-card/85 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/40'
              : 'py-2 bg-transparent border border-transparent'
          }`}
        >
          <MagneticButton strength={0.2}>
            <a
              href="#hero"
              className="inline-flex items-center gap-2.5 group focus:outline-none"
            >
              <span className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary-light group-hover:bg-primary/25 transition-colors">
                <Terminal size={18} />
              </span>
              <span className="font-display font-bold text-lg tracking-tight text-text-main">
                rajesh<span className="text-primary-light">.dev</span>
              </span>
            </a>
          </MagneticButton>

          {/* Desktop Navigation with Sliding Pill & Animated Underline */}
          <div className="hidden md:flex items-center gap-1 relative">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setActiveSection(link.id)}
                  className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-colors group ${
                    isActive
                      ? 'text-primary-light'
                      : 'text-text-muted hover:text-text-main'
                  }`}
                >
                  {isActive && (
                    <>
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-primary/12 border border-primary/25 -z-10"
                      />
                      <motion.span
                        layoutId="activeNavUnderline"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute bottom-1 left-4 right-4 h-[2px] rounded-full bg-gradient-to-r from-primary-light to-cyan-300"
                      />
                    </>
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <MagneticButton>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-bg-dark font-semibold text-sm hover:bg-primary-light transition-colors shadow-lg shadow-primary/20"
              >
                Hire Me
                <ArrowUpRight size={16} />
              </a>
            </MagneticButton>
          </div>

          {/* Animated Hamburger Menu Toggle */}
          <button
            type="button"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 rounded-xl text-text-muted hover:text-text-main hover:bg-white/5 transition-colors flex flex-col items-center justify-center gap-1.5"
          >
            <motion.span
              animate={isOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="w-5 h-[2px] bg-current rounded-full block origin-center"
            />
            <motion.span
              animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.15 }}
              className="w-5 h-[2px] bg-current rounded-full block"
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="w-5 h-[2px] bg-current rounded-full block origin-center"
            />
          </button>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="md:hidden mt-2 rounded-2xl glass-card p-3 space-y-1"
            >
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-primary/15 text-primary-light border border-primary/25'
                      : 'text-text-muted hover:text-text-main hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </motion.a>
              ))}
              <div className="pt-2 border-t border-white/10">
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-1.5 w-full px-4 py-2.5 rounded-xl bg-primary text-bg-dark font-semibold text-sm hover:bg-primary-light transition-colors"
                >
                  Hire Me
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;
