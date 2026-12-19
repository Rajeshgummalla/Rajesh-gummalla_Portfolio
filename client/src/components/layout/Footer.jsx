import React from 'react';
import { Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-bg-card/40 py-10">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary-light">
              <Terminal size={17} />
            </span>
            <div>
              <h3 className="text-base font-bold text-text-main">{PROFILE.name}</h3>
              <p className="text-xs text-text-muted">
                {PROFILE.role} · {PROFILE.location}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-text-muted hover:text-primary-light hover:border-primary/30 transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-text-muted hover:text-primary-light hover:border-primary/30 transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-text-muted hover:text-primary-light hover:border-primary/30 transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <span className="px-3 py-1 rounded-full bg-bg-dark border border-white/10 font-mono text-[11px] text-primary-light">
            Built with MERN Stack
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
