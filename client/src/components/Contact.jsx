import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Github,
  Linkedin,
  Loader2,
} from 'lucide-react';
import SectionHeading from './common/SectionHeading';
import TiltSpotlightCard from './common/TiltSpotlightCard';
import MagneticButton from './common/MagneticButton';
import { PROFILE } from '../data/portfolioData';

const INITIAL_FORM = { name: '', email: '', message: '' };
const EASE_OUT = [0.22, 1, 0.36, 1];

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, message } = formData;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ type: 'error', message: 'Please fill out all fields before sending.' });
      return;
    }

    setStatus({ type: 'loading', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Unable to send message. Please try again.');
      }

      setStatus({
        type: 'success',
        message: data.message || 'Message sent successfully!',
      });
      setFormData(INITIAL_FORM);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Failed to connect to the server.',
      });
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="section-container">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something together"
          subtitle="Looking for a Junior Full Stack Developer who cares about clean APIs, solid data models, and thoughtful UI? Drop a message."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Contact Info Panel */}
          <TiltSpotlightCard
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            tiltMax={3}
            gradientBorder
            className="lg:col-span-5 rounded-3xl glass-card p-6 space-y-4 group"
          >
            <div className="relative z-10 space-y-4">
              {/* Email */}
              <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-bg-dark/70 border border-white/10 hover:border-primary/25 transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary-light shrink-0">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-text-muted">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-text-main hover:text-primary-light transition-colors truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <motion.button
                  type="button"
                  data-cursor="copy"
                  whileTap={{ scale: 0.9 }}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="relative p-2 rounded-lg bg-white/5 border border-white/10 text-text-muted hover:text-primary-light hover:border-primary/30 transition-colors shrink-0"
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.span
                        key="check"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="text-emerald-400 block"
                      >
                        <Check size={16} />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="block"
                      >
                        <Copy size={16} />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-bg-dark/70 border border-white/10 hover:border-primary/25 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary-light shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-text-muted">Phone</p>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="text-sm font-medium text-text-main hover:text-primary-light transition-colors"
                  >
                    +91 {PROFILE.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-bg-dark/70 border border-white/10 hover:border-primary/25 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary-light shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs text-text-muted">Location</p>
                  <p className="text-sm font-medium text-text-main">{PROFILE.location}</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <MagneticButton className="w-full">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-text-main hover:bg-white/10 hover:border-primary/30 transition-colors"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                </MagneticButton>
                <MagneticButton className="w-full">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-text-main hover:bg-white/10 hover:border-primary/30 transition-colors"
                  >
                    <Linkedin size={16} />
                    LinkedIn
                  </a>
                </MagneticButton>
              </div>
            </div>
          </TiltSpotlightCard>

          {/* Contact Form */}
          <TiltSpotlightCard
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT }}
            enableTilt={false}
            gradientBorder
            className="lg:col-span-7 rounded-3xl glass-card group"
          >
            <form
              onSubmit={handleSubmit}
              className="relative z-10 p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-bg-dark/80 border border-white/10 text-text-main placeholder:text-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-bg-dark/80 border border-white/10 text-text-main placeholder:text-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, project, or opportunity..."
                  required
                  className="w-full px-4 py-3 rounded-xl bg-bg-dark/80 border border-white/10 text-text-main placeholder:text-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-sm resize-none"
                />
              </div>

              {/* Animated Status Banner */}
              <AnimatePresence mode="wait">
                {status.type === 'success' && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-sm"
                  >
                    <CheckCircle2 size={18} className="shrink-0" />
                    <span>{status.message}</span>
                  </motion.div>
                )}

                {status.type === 'error' && (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 text-sm"
                  >
                    <AlertCircle size={18} className="shrink-0" />
                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <MagneticButton>
                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-bg-dark font-semibold text-sm sm:text-base hover:bg-primary-light disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-lg shadow-primary/20"
                >
                  {status.type === 'loading' ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={17} />
                    </>
                  )}
                </button>
              </MagneticButton>
            </form>
          </TiltSpotlightCard>
        </div>
      </div>
    </section>
  );
};

export default Contact;
