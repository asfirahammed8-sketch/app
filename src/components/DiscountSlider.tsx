import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Flame } from 'lucide-react';

interface DiscountSliderProps {
  onEnrollNow: () => void;
}

export default function DiscountSlider({ onEnrollNow }: DiscountSliderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 59, seconds: 11 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!isVisible) return null;
  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 w-auto sm:w-[360px] max-w-[calc(100%-2rem)] sm:max-w-sm z-[9999] bg-primary text-white rounded-2xl shadow-2xl p-5 sm:p-6 border border-white/10 animate-fade-in max-h-[90vh] overflow-y-auto"
    >
      <button
        onClick={() => setIsVisible(false)}
        className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors cursor-pointer"
        aria-label="Close"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="bg-secondary-container text-slate-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-sm flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 fill-slate-950" />
            Limited Offer
          </span>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] font-black text-secondary-container tracking-wider uppercase">Featured Special Offer</span>
          <h4 className="font-display font-black text-base sm:text-lg text-white leading-tight">
            Special 50% Discount on Full Stack Web Development!
          </h4>
          <p className="text-white/85 font-mono text-xs sm:text-sm font-bold pt-1">
            Offer Ends In:{' '}
            <span className="text-secondary-container">
              {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
            </span>
          </p>
        </div>

        <button
          onClick={onEnrollNow}
          className="w-full bg-secondary-container hover:bg-secondary-hover text-slate-950 font-sans font-black text-xs uppercase tracking-widest py-3 rounded-lg transition-all active:scale-95 cursor-pointer"
        >
          Enroll Now
        </button>
      </div>
    </div>,
    document.body
  );
}
