import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Star, Clock, ArrowRight, ChevronLeft, ChevronRight, Flame, Users, X, Copy, Check, Sparkles } from 'lucide-react';
import { COURSES } from '../data/courses';
import { Course, CourseCategory } from '../types';
import { getOptimizedImageUrl } from '../utils/imageOptimizer';

interface TopicsCarouselProps {
  onSelectCourse: (course: Course) => void;
  onBrowseCourses: () => void;
  onEnroll?: (courseId: string) => void;
}

export default function TopicsCarousel({ onSelectCourse, onBrowseCourses, onEnroll }: TopicsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<CourseCategory | 'all'>('all');
  const [offeredCourse, setOfferedCourse] = useState<Course | null>(null);
  const [countdown, setCountdown] = useState(599);
  const [copied, setCopied] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredCourses = COURSES.filter(
    (course) => selectedCategory === 'all' || course.category === selectedCategory
  );

  // Reset when category changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [selectedCategory]);

  // Number of visible cards depending on viewport
  const [visibleCount, setVisibleCount] = useState(3);
  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setVisibleCount(3);
      else if (window.innerWidth >= 640) setVisibleCount(2);
      else setVisibleCount(1);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const total = filteredCourses.length;

  // We render a window of (visibleCount + 2) cards centred on currentIndex
  // so there's always one card offscreen on each side for smooth entry/exit.
  // All positioning is pure CSS transform — no scrollLeft, no DOM reset.
  const RENDER_EXTRA = 2; // cards rendered beyond visible on each side
  const windowSize = visibleCount + RENDER_EXTRA * 2;

  const navigate = (dir: 1 | -1) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => prev + dir);
    setTimeout(() => setIsAnimating(false), 380);
  };

  // Real index (0..total-1) for any absolute offset
  const realIdx = (offset: number) => ((offset % total) + total) % total;

  // Cards to render: indices from (currentIndex - RENDER_EXTRA) to (currentIndex + visibleCount + RENDER_EXTRA - 1)
  const cardSlots = Array.from({ length: windowSize }, (_, i) => {
    const absIdx = currentIndex - RENDER_EXTRA + i;
    const course = filteredCourses[realIdx(absIdx)];
    return { absIdx, course };
  });

  // Open Offer modal and reset ticking timer
  const handleOpenOffer = (course: Course) => {
    setOfferedCourse(course);
    setCountdown(599); // 9m 59s
    setCopied(false);
    setStudentName('');
    setStudentPhone('');
  };

  // Copy coupon code to clipboard
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Handle direct discount form enrollment
  const handleDiscountEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offeredCourse) return;
    if (!studentName.trim() || !studentPhone.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      if (onEnroll) {
        onEnroll(offeredCourse.id);
      }
      setIsSubmitting(false);
      setOfferedCourse(null);
    }, 1200);
  };

  // Urgent Countdown timer ticking logic
  useEffect(() => {
    if (!offeredCourse) return;

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [offeredCourse]);

  // Formats remaining seconds to MM:SS
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <section className="py-20 bg-white dot-pattern overflow-hidden animate-fade-in" id="courses-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading Row */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-primary font-sans text-xs font-bold uppercase tracking-[0.25em] mb-3 block">
            OUR CURRICULUM
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-on-background mb-4 leading-tight">
            What You Will Learn
          </h2>
          <p className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl mx-auto">
            Choose your preferred IT track, view our high-demand professional categories, and unlock instant special offers.
          </p>
        </div>

        {/* Category Tabs/Buttons Selector */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {(['all', 'Graphic Design', 'Web Development', 'Digital Marketing'] as const).map((cat) => (
            <button
              key={cat}
              id={`cat-btn-${cat.toLowerCase().replace(' ', '-')}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-sans text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.15em] transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-primary text-white shadow-lg scale-102 border border-primary'
                  : 'bg-slate-50 text-slate-600 border border-slate-200/60 hover:bg-slate-100 hover:text-primary hover:border-slate-300'
              }`}
            >
              {cat === 'all' ? 'All Courses' : cat}
            </button>
          ))}
        </div>

        {/* Carousel */}
        <div className="relative mb-8 px-4 sm:px-14">

          {/* Left Arrow */}
          <button
            onClick={() => navigate(-1)}
            id="carousel-btn-prev"
            className="absolute left-0 sm:left-1 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 flex items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 z-20 cursor-pointer"
            aria-label="Previous Course"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          </button>

          {/* Viewport — clips the offscreen cards */}
          <div className="overflow-hidden">
            {/* Track — slides via transform, no scrollLeft */}
            <div
              className="flex gap-6 py-2"
              style={{
                transform: `translateX(calc(-${RENDER_EXTRA * (100 / visibleCount)}% - ${RENDER_EXTRA * 24 / visibleCount}px))`,
                transition: isAnimating ? 'transform 350ms cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
              }}
            >
              {cardSlots.map(({ absIdx, course }) => {
                const isVisible = absIdx >= currentIndex && absIdx < currentIndex + visibleCount;
                const studentCount = parseInt(course.reviewCount) * 3 + 128;
                return (
                  <div
                    key={absIdx}
                    onClick={() => isVisible && onSelectCourse(course)}
                    className="shrink-0 group bg-white rounded-2xl overflow-hidden card-shadow border border-slate-100 card-shadow-hover flex flex-col transition-all duration-300"
                    style={{
                      width: `calc(${100 / visibleCount}% - ${(visibleCount - 1) * 24 / visibleCount}px)`,
                      opacity: isVisible ? 1 : 0.35,
                      pointerEvents: isVisible ? 'auto' : 'none',
                      cursor: isVisible ? 'pointer' : 'default',
                    }}
                  >
                    {/* Image */}
                    <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                      <img
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        src={getOptimizedImageUrl(course.image, { width: 500 })}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
                      <span className="absolute top-3 left-3 bg-primary/95 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs">
                        {course.label}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="p-6 flex flex-col flex-1 justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-wider text-secondary block mb-1.5">
                          {course.category}
                        </span>
                        <h3 className="font-display font-bold text-base text-on-background mb-3 group-hover:text-primary transition-colors line-clamp-2 min-h-[3rem]">
                          {course.title}
                        </h3>
                        <div className="flex items-center gap-1 text-xs font-semibold text-on-surface-variant mb-4 bg-slate-50 p-2.5 rounded-lg border border-slate-100 w-fit">
                          <Star className="w-3.5 h-3.5 text-secondary-container fill-secondary-container" />
                          <span>{course.rating}</span>
                          <span className="text-slate-400 font-normal">({course.reviewCount} reviews)</span>
                        </div>
                        <p className="font-sans text-xs text-on-surface-variant leading-relaxed mb-6 line-clamp-2 min-h-[2.25rem]">
                          {course.description}
                        </p>
                      </div>
                      <div className="space-y-4 pt-4 border-t border-slate-100 mt-auto">
                        <div className="flex items-center justify-between">
                          <div className="flex flex-col">
                            <span className="text-[10px] text-slate-400 line-through font-medium leading-none">
                              ৳{course.originalPrice.toLocaleString()}
                            </span>
                            <span className="text-lg font-black text-primary leading-tight mt-0.5">
                              ৳{course.price.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                            <Clock className="w-3.5 h-3.5 text-primary/60" />
                            <span>{course.duration}</span>
                          </div>
                        </div>
                        <button
                          onClick={(e) => { e.stopPropagation(); onSelectCourse(course); }}
                          className="w-full bg-primary hover:bg-primary-hover text-white font-black text-[11.5px] uppercase tracking-wider py-3.5 rounded-full transition-all active:scale-95 duration-300 flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md cursor-pointer"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => navigate(1)}
            id="carousel-btn-next"
            className="absolute right-0 sm:right-1 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 flex items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 z-20 cursor-pointer"
            aria-label="Next Course"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex items-center justify-center gap-2 mb-16">
          {filteredCourses.map((_, i) => (
            <button
              key={i}
              onClick={() => { if (!isAnimating) setCurrentIndex(i); }}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                realIdx(currentIndex) === i
                  ? 'w-6 h-2 bg-primary'
                  : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to course ${i + 1}`}
            />
          ))}
        </div>

        {/* Big Conversion Banner */}
        <div
          className="rounded-2xl shadow-xl overflow-hidden relative p-8 md:p-12 border border-white/10 select-none isolation-isolate"
          style={{
            background: `radial-gradient(circle at top left, rgba(255, 255, 255, 0.15), transparent 30%), linear-gradient(135deg, #00184b 0%, #012d7a 45%, #0b2e73 100%)`
          }}
        >
          {/* Simple decorative banner background */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at top left, rgba(255, 255, 255, 0.18), transparent 26%), radial-gradient(circle at 85% 25%, rgba(255, 255, 255, 0.08), transparent 20%), linear-gradient(135deg, rgba(255,255,255,0.04), transparent 55%)',
            }}
          />
          <div className="absolute top-8 left-8 w-36 h-36 rounded-full bg-white/10 blur-3xl opacity-80 animate-float-drift" />
          <div className="absolute bottom-10 right-10 w-44 h-44 rounded-full bg-secondary-container/10 blur-3xl opacity-60 animate-float-drift" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl text-center md:text-left">
              <h3 className="font-display font-bold text-2xl md:text-3xl text-white mb-3">
                Freelancing & Outsourcing Support
              </h3>
              <p className="font-sans text-sm md:text-base text-slate-200 leading-relaxed">
                Receive dedicated guidelines for online earning after completing your course. Master profile creation, portfolio building, and gig optimization strategies for marketplaces like Fiverr and Upwork.
              </p>
            </div>
            <div className="flex flex-col items-center gap-2 shrink-0 relative z-20">
              <button
                onClick={onBrowseCourses}
                className="bg-secondary-container hover:bg-secondary-hover text-slate-950 font-black text-sm px-8 py-4 rounded-full shadow-lg hover:shadow-secondary-container/20 transition-all active:scale-95 duration-300 flex items-center gap-2 cursor-pointer"
              >
                Start Earning Now
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                HIGH-DEMAND TRACK
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Special Offer Premium Portal Pop-up Dialog Modal */}
      {offeredCourse && createPortal(
        <div className="fixed inset-0 z-[10000] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
          <div
            id="special-offer-popup"
            className="bg-white w-full max-w-md rounded-3xl overflow-hidden relative border border-slate-100 shadow-2xl animate-scale-up p-5 sm:p-8 flex flex-col text-on-surface my-auto max-h-[95vh] sm:max-h-[90vh] overflow-y-auto"
          >
            {/* Close Modal button */}
            <button
              onClick={() => setOfferedCourse(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Glowing Hot Deal Tag and Header */}
            <div className="flex flex-col items-center text-center mt-2 mb-6">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 animate-bounce mb-3">
                <Flame className="w-6 h-6 fill-orange-500" />
              </div>
              <span className="text-[10px] font-black text-orange-600 tracking-widest uppercase bg-orange-50 px-3 py-1 rounded-full border border-orange-100 mb-1.5">
                LIMITED TIME SPECIAL OFFER
              </span>
              <h3 className="font-display font-black text-xl text-primary leading-tight px-2">
                Unlock Your 50% Admission Discount!
              </h3>
              <p className="font-sans text-xs text-slate-500 mt-1">
                For the course: <strong className="text-primary font-bold">{offeredCourse.title}</strong>
              </p>
            </div>

            {/* Displaying Course Detail summary & Pricing */}
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-4 space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <img
                  src={getOptimizedImageUrl(offeredCourse.image, { width: 150 })}
                  alt={offeredCourse.title}
                  className="w-16 h-12 object-cover rounded-lg border border-slate-200"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1">
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{offeredCourse.category}</span>
                  <h4 className="font-display font-extrabold text-xs text-primary line-clamp-1">{offeredCourse.title}</h4>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span className="text-[10px] text-slate-400 line-through">৳{offeredCourse.originalPrice.toLocaleString()}</span>
                    <span className="text-xs font-black text-orange-600">৳{offeredCourse.price.toLocaleString()}</span>
                    <span className="text-[8px] font-bold bg-emerald-100 text-emerald-700 px-1.5 py-0.2 rounded-sm uppercase tracking-wider">Save 50%</span>
                  </div>
                </div>
              </div>

              {/* Promo Code section with Copy Button */}
              <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between gap-3">
                <div className="flex-1">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Promo Coupon Code</span>
                  <span className="font-mono text-sm font-black text-primary select-all">DREAMIT-SPECIAL-50</span>
                </div>
                <button
                  onClick={() => handleCopyCode('DREAMIT-SPECIAL-50')}
                  className="bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-primary p-2 rounded-lg transition-colors flex items-center gap-1.5 text-[10px] font-bold"
                  title="Copy Code"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Code
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Urgency countdown indicator */}
            <div className="flex items-center justify-center gap-2 mb-6 text-sm text-slate-700 font-bold bg-orange-50/50 p-2.5 rounded-xl border border-dashed border-orange-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span>This special code expires in:</span>
              <span className="font-mono text-red-600 font-black tracking-wider text-base">{formatTime(countdown)}</span>
            </div>

            {/* Admission form for claiming discount */}
            <form onSubmit={handleDiscountEnrollSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block" htmlFor="std-name">Full Name</label>
                <input
                  type="text"
                  id="std-name"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary outline-none text-xs font-medium"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block" htmlFor="std-phone">Phone Number</label>
                <input
                  type="tel"
                  id="std-phone"
                  value={studentPhone}
                  onChange={(e) => setStudentPhone(e.target.value)}
                  placeholder="e.g. +880 1700-000000"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary outline-none text-xs font-medium"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary-hover text-white font-black text-xs uppercase tracking-wider py-4 rounded-full transition-all active:scale-95 duration-300 flex items-center justify-center gap-2 mt-2 shadow-lg disabled:opacity-75"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Applying Discount & Enrolling...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-secondary-container" />
                    Enroll with 50% Discount Now
                  </>
                )}
              </button>
            </form>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
