import React, { useState, useEffect, useRef, useCallback } from 'react';
import { BookOpen, Menu, X, Calendar, Info, Home as HomeIcon, Phone } from 'lucide-react';
import { Enrollment } from '../types';
import { getOptimizedImageUrl } from '../utils/imageOptimizer';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  activeTab: 'home' | 'about' | 'courses' | 'events' | 'contact';
  setActiveTab: (tab: 'home' | 'about' | 'courses' | 'events' | 'contact') => void;
  enrollments: Enrollment[];
}

export default function Header({ activeTab, setActiveTab, enrollments }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let ticking = false;
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      lastScrollY = window.scrollY;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(lastScrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        isMobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(event.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  const handleTabClick = useCallback((tabId: 'home' | 'about' | 'courses' | 'events' | 'contact') => {
    setActiveTab(tabId);
  }, [setActiveTab]);

  const handleMobileTabClick = useCallback((tabId: 'home' | 'about' | 'courses' | 'events' | 'contact') => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
  }, [setActiveTab]);

  const handleLogoClick = useCallback(() => {
    setActiveTab('home');
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [setActiveTab]);

  const tabs = [
    { id: 'home',    label: 'Home',    icon: HomeIcon },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'events',  label: 'Events',  icon: Calendar },
    { id: 'about',   label: 'About',   icon: Info },
    { id: 'contact', label: 'Contact', icon: Phone },
  ] as const;

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 ${
        isScrolled ? 'pt-4 px-4 sm:px-6 md:px-8' : 'pt-0 px-0'
      }`}
      style={{ transition: 'padding 150ms cubic-bezier(0.4, 0, 0.2, 1)' }}
    >
      <div
        className={`mx-auto ${
          isScrolled
            ? 'max-w-6xl bg-white/92 backdrop-blur-md border border-slate-200/60 shadow-lg rounded-2xl px-6'
            : 'max-w-7xl bg-transparent border-transparent shadow-none px-4 sm:px-6 lg:px-8'
        }`}
        style={{
          transition:
            'background-color 150ms cubic-bezier(0.4, 0, 0.2, 1), border-color 150ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1), border-radius 150ms cubic-bezier(0.4, 0, 0.2, 1), max-width 150ms cubic-bezier(0.4, 0, 0.2, 1), padding 150ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div
          className={`flex justify-between items-center ${isScrolled ? 'h-16' : 'h-20'}`}
          style={{ transition: 'height 150ms cubic-bezier(0.4, 0, 0.2, 1)' }}
        >
          {/* LOGO & BRAND */}
          <div
            onClick={handleLogoClick}
            className="flex items-center gap-0.5 cursor-pointer group flex-nowrap shrink-0 whitespace-nowrap"
          >
            <img
              alt="REAMIT Logo"
              className="h-[2.2em] w-auto object-contain shrink-0"
              style={{ transition: 'transform 150ms cubic-bezier(0.4, 0, 0.2, 1)' }}
              onMouseEnter={(e: React.MouseEvent<HTMLImageElement>) => (e.currentTarget.style.transform = 'scale(1.05)')}
              onMouseLeave={(e: React.MouseEvent<HTMLImageElement>) => (e.currentTarget.style.transform = 'scale(1)')}
              src={getOptimizedImageUrl(
                'https://lh3.googleusercontent.com/aida-public/AB6AXuCwwh5bACHkeLKjavFbg1ow4gp0w9jo8AiUIW3B2SIhcJYlPHLO378ArVNJgpej5zAbDUS5b9Ak2NZxl17v5Tr1ujB4O1j6U6Q1XkUmejqxjGYglyqmUMiV_OKMbPazj36Jvu6rsdGGvRMK_74-vbJxvKxqKqzcJiygN1WmX09UxPCFvuKQwqlkLDNlRuGH2rcMSnPks9P5mooGPkAnm_7kroYRtHL1yDhcA8EzQ6ux0bgzvLwbqqSwE_OUGpAh-m3oEU1SFvm1Pc9x',
                { width: 100 }
              )}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
            />
            <span
              className={`font-display font-black text-xl sm:text-2xl tracking-tighter leading-none shrink-0 whitespace-nowrap ${
                isScrolled ? 'text-primary' : 'text-white'
              }`}
              style={{ transition: 'color 150ms cubic-bezier(0.4, 0, 0.2, 1)' }}
            >
              REAMIT
            </span>
          </div>

          {/* DESKTOP NAV + MOBILE TRIGGER */}
          <div className="flex items-center gap-2 lg:gap-4">
            <nav
              className={`hidden md:flex items-center gap-0.5 lg:gap-1.5 p-0.5 lg:p-1 rounded-full border ${
                isScrolled
                  ? 'bg-slate-100/70 border-slate-200/50'
                  : 'bg-white/5 border-white/10'
              }`}
              style={{
                transition:
                  'background-color 150ms cubic-bezier(0.4, 0, 0.2, 1), border-color 150ms cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabClick(tab.id)}
                    className={`relative px-3 lg:px-4 py-1.5 lg:py-2 rounded-full font-sans text-[13px] lg:text-sm font-semibold tracking-wide cursor-pointer ${
                      isActive
                        ? isScrolled
                          ? 'text-white font-bold'
                          : 'text-primary font-bold'
                        : isScrolled
                        ? 'text-slate-600 hover:text-[#002068] hover:bg-slate-200/40'
                        : 'text-white/80 hover:text-white hover:bg-white/5'
                    }`}
                    style={{
                      transition:
                        'color 120ms cubic-bezier(0.4, 0, 0.2, 1), background-color 120ms cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTabIndicator"
                        className={`absolute inset-0 rounded-full z-0 ${
                          isScrolled ? 'bg-primary shadow-sm' : 'bg-white shadow-md'
                        }`}
                        transition={{ type: 'spring', stiffness: 500, damping: 40, mass: 0.6 }}
                      />
                    )}
                    <span className="flex items-center gap-1 lg:gap-1.5 relative z-10 pointer-events-none">
                      <tab.icon className="w-3.5 h-3.5" />
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Hamburger */}
            <button
              ref={hamburgerRef}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-xl border cursor-pointer ${
                isScrolled || isMobileMenuOpen
                  ? 'text-slate-800 bg-slate-50 border-slate-200/80 hover:bg-slate-100'
                  : 'text-white bg-white/10 border-white/15 hover:bg-white/15'
              }`}
              style={{
                transition:
                  'color 150ms cubic-bezier(0.4, 0, 0.2, 1), background-color 150ms cubic-bezier(0.4, 0, 0.2, 1), border-color 150ms cubic-bezier(0.4, 0, 0.2, 1)',
              }}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 stroke-[2]" />
              ) : (
                <Menu className="w-5 h-5 stroke-[2]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DROPDOWN */}
      <AnimatePresence mode="wait">
        {isMobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
            style={{ willChange: 'transform, opacity' }}
            className="md:hidden bg-white shadow-xl overflow-hidden mt-2 mx-4 rounded-2xl border border-slate-200/80"
          >
            <div className="px-4 py-4 space-y-1">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => handleMobileTabClick(tab.id)}
                    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl font-bold text-sm cursor-pointer ${
                      isActive
                        ? 'bg-primary/5 text-primary'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                    }`}
                    style={{
                      transition:
                        'color 120ms cubic-bezier(0.4, 0, 0.2, 1), background-color 120ms cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                    whileHover={{ x: 4, transition: { duration: 0.15, ease: [0.4, 0, 0.2, 1] } }}
                    whileTap={{ x: 0 }}
                  >
                    <span className="flex items-center gap-3">
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                    </span>
                    {isActive && (
                      <motion.span
                        className="w-1.5 h-1.5 rounded-full bg-primary"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
