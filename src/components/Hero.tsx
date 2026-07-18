import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Sparkles, CheckCircle2, Award, Users, Phone } from 'lucide-react';
import { getOptimizedImageUrl } from '../utils/imageOptimizer';
import ParticleHeroBackground from './ParticleHeroBackground';

const heroImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAbG-nTVLO703CxDpE6VFNXryqxLWLcaZ9PiE6KJxgROZOCqalMIBiplTlSs2m45rCbQZOnOJloxZrq0PaEfxiE1jFLM2uP1ujLZ7dIp1FMIUlz6NCQyWNAz-Xo7ZxLPQamDjUSWqxWM5zGhU3ULU6WgL8Hy8tYCTBtLVOuXBWbWue1BdARfl5KtU5CGdRUbv6ojV4Fccs821JG3FvGgSYzjVDN5lnjZozBfe7gRDs1vjKfp584yaVieiGPLatm2YQ6reeNWZ4wObsj';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.15, ease: 'easeOut' },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const underlineVariants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    transition: { delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

interface HeroProps {
  onExploreCourses: () => void;
  onContactAdmissions?: () => void;
}

export default function Hero({ onExploreCourses, onContactAdmissions }: HeroProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      id="hero-section"
      className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden select-none pt-20"
    >
      {/* ── Background Layer with ParticleHeroBackground ── */}
      <ParticleHeroBackground />

      {/* ── Overlay Gradient for Text Contrast ── */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent pointer-events-none z-0" />

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT: Text Content */}
          <motion.div
            className="flex flex-col gap-6 sm:gap-8 text-center lg:text-left"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {/* Top Micro-badge */}
            <motion.div className="flex justify-center lg:justify-start" variants={itemVariants}>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/15 rounded-full backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5 text-secondary-container animate-pulse" />
                <span className="text-[11px] sm:text-xs font-bold text-slate-100 uppercase tracking-wider">
                  Naogaon's #1 IT Training Academy
                </span>
              </div>
            </motion.div>

            <motion.div className="space-y-4" variants={itemVariants}>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-[2.85rem] xl:text-[3.5rem] text-white leading-[1.15] tracking-tight">
                Start Your{' '}
                <span className="text-secondary-container relative inline-block">
                  Freelancing Career
                  <motion.svg
                    className="absolute w-full left-0 text-secondary-container/50"
                    style={{ height: '6px', bottom: '-4px' }}
                    preserveAspectRatio="none"
                    viewBox="0 0 100 10"
                    variants={underlineVariants}
                  >
                    <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="3.5" />
                  </motion.svg>
                </span>{' '}
                With Naogaon's Premier IT Institute
              </h1>

              <motion.p
                className="text-base sm:text-lg text-slate-100 max-w-lg mx-auto lg:mx-0 leading-relaxed drop-shadow-sm font-medium"
                variants={itemVariants}
              >
                Unlock high-demand tech skills and launch your global freelancing career. Learn
                directly from certified industry experts in Naogaon and start earning globally.
              </motion.p>
            </motion.div>

            {/* CTA Section */}
            <motion.div className="flex flex-wrap items-center justify-center lg:justify-start gap-4" variants={itemVariants}>
              <motion.button
                onClick={onExploreCourses}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-secondary-container text-slate-950 rounded-xl font-black text-sm shadow-[0_4px_24px_rgba(253,187,20,0.35)] cursor-pointer transition-colors hover:bg-secondary-hover active:scale-95"
                whileHover={{ scale: 1.04, boxShadow: '0 8px 32px rgba(253,187,20,0.45)' }}
                whileTap={{ scale: 0.97 }}
              >
                Explore Courses
                <motion.span animate={{ x: isHovered ? 4 : 0 }} transition={{ duration: 0.15 }}>
                  <ArrowRight className="w-5 h-5" />
                </motion.span>
              </motion.button>

              {onContactAdmissions && (
                <motion.button
                  onClick={onContactAdmissions}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-white/30 rounded-xl font-bold text-sm cursor-pointer transition-colors active:scale-95 backdrop-blur-sm"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Phone className="w-4 h-4 text-secondary-container" />
                  Contact Admissions
                </motion.button>
              )}
            </motion.div>

            {/* Trust bar */}
            <motion.div className="pt-6 border-t border-white/10" variants={itemVariants}>
              <p className="text-[10px] sm:text-xs text-slate-300 mb-4 uppercase tracking-widest font-bold text-center lg:text-left">
                Trusted by professionals working on
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6">
                {/* Styled Upwork badge */}
                <div className="flex items-center gap-1.5 bg-black/35 px-3 py-1.5 rounded-lg border border-white/5 shadow-sm">
                  <span className="text-sm font-black tracking-tighter text-[#14A800]">upwork</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#14A800]" />
                  <span className="text-[10px] font-bold text-slate-300">Top Rated</span>
                </div>

                {/* Styled Fiverr badge */}
                <div className="flex items-center gap-1.5 bg-black/35 px-3 py-1.5 rounded-lg border border-white/5 shadow-sm">
                  <span className="text-sm font-black tracking-tighter text-[#1dbf73]">fiverr.</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1dbf73]" />
                  <span className="text-[10px] font-bold text-slate-300">Pro Academy</span>
                </div>

                <div className="hidden sm:block w-px h-6 bg-white/15" />

                {/* Star review badge */}
                <div className="flex items-center gap-2 bg-white/5 px-3.5 py-1.5 rounded-xl border border-white/10 shadow-md">
                  <div className="flex -space-x-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-secondary-container fill-secondary-container stroke-secondary-container" />
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-white leading-none">4.9/5 Stars</p>
                    <p className="text-[10px] text-slate-300 leading-none mt-0.5">(350+ Reviews)</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: Interactive Graphic / Image Area */}
          <motion.div
            className="relative w-full max-w-[460px] sm:max-w-[520px] lg:max-w-none mx-auto group"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            {/* Shadow cards */}
            <div className="absolute inset-0 bg-[#012d7a]/60 rounded-2xl translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 -z-10 border border-white/10 transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5" />
            {/* Glow ring */}
            <div className="absolute -inset-3 border border-secondary-container/20 rounded-3xl opacity-25 -z-20 pointer-events-none" />

            {/* Main Image Container */}
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-slate-950 transition-shadow duration-300 group-hover:shadow-[0_20px_40px_rgba(253,187,20,0.25)]">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src={getOptimizedImageUrl(heroImage, { width: 900 })}
                referrerPolicy="no-referrer"
                alt="Dream IT studio and mentorship"
                loading="eager"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Badge 1: Admissions Open (Top-right) */}
            <div
              className="absolute -top-4 -right-3 sm:-top-5 sm:-right-4 bg-white px-3.5 py-2 rounded-xl shadow-xl border border-slate-100 flex items-center gap-2 animate-float-drift z-10"
              style={{ animationDuration: '3.5s' }}
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-800 whitespace-nowrap">
                Admissions Open
              </span>
            </div>

            {/* Badge 2: 100% Practical (Bottom-left floating) */}
            <div
              className="absolute -bottom-4 -left-4 bg-slate-900/90 text-white px-4 py-2.5 rounded-xl shadow-xl border border-white/10 flex items-center gap-2.5 animate-float-drift z-10"
              style={{ animationDuration: '4.5s', animationDelay: '0.7s' }}
            >
              <div className="p-1 bg-secondary-container rounded-lg text-slate-950">
                <CheckCircle2 className="w-4 h-4 stroke-[3]" />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none">TRAINING MODEL</p>
                <p className="text-xs font-extrabold text-white leading-none mt-1">100% Practical Classes</p>
              </div>
            </div>

            {/* Badge 3: Mentor / Placement Support (Top-left floating) */}
            <div
              className="absolute top-1/2 -left-8 -translate-y-1/2 bg-slate-900/90 text-white px-4 py-2.5 rounded-xl shadow-xl border border-white/10 flex items-center gap-2.5 animate-float-drift z-10 hidden sm:flex"
              style={{ animationDuration: '5s', animationDelay: '1.2s' }}
            >
              <div className="p-1 bg-emerald-500 rounded-lg text-white">
                <Award className="w-4 h-4 stroke-[2.5]" />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider leading-none">CAREER SUPPORT</p>
                <p className="text-xs font-extrabold text-white leading-none mt-1">Job Placement Help</p>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
