import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Star, Clock, ArrowRight } from 'lucide-react';
import { COURSES } from '../data/courses';
import { Course, CourseCategory } from '../types';
import { getOptimizedImageUrl } from '../utils/imageOptimizer';

interface HomeCoursesCarouselProps {
  onSelectCourse: (course: Course) => void;
  onBrowseAll: () => void;
}



export default function HomeCoursesCarousel({ onSelectCourse, onBrowseAll }: HomeCoursesCarouselProps) {
  // ── Category filter ──────────────────────────────────────────────────────
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory | 'all'>('all');
  const filteredCourses = COURSES.filter(
    (c) => selectedCategory === 'all' || c.category === selectedCategory
  );

  // ── Responsive card count ────────────────────────────────────────────────
  const [cardsToShow, setCardsToShow] = useState(3);
  const recalc = useCallback(() => {
    if (window.innerWidth < 640) setCardsToShow(1);
    else if (window.innerWidth < 1024) setCardsToShow(2);
    else setCardsToShow(3);
  }, []);
  useEffect(() => {
    recalc();
    window.addEventListener('resize', recalc);
    return () => window.removeEventListener('resize', recalc);
  }, [recalc]);

  // ── Infinite-loop carousel state ─────────────────────────────────────────
  const [currentIndex, setCurrentIndex] = useState(filteredCourses.length);
  const [animated, setAnimated] = useState(false);
  const isTransitioning = useRef(false);

  // Reset to middle copy whenever filter or card count changes
  useEffect(() => {
    isTransitioning.current = false;
    setAnimated(false);
    setCurrentIndex(filteredCourses.length);
  }, [selectedCategory, filteredCourses.length]);

  const extendedCourses = [...filteredCourses, ...filteredCourses, ...filteredCourses];

  const slideTo = (next: number, withAnim: boolean) => {
    setAnimated(withAnim);
    setCurrentIndex(next);
  };

  const nextSlide = () => {
    if (isTransitioning.current || filteredCourses.length === 0) return;
    isTransitioning.current = true;
    slideTo(currentIndex + 1, true);
  };

  const prevSlide = () => {
    if (isTransitioning.current || filteredCourses.length === 0) return;
    isTransitioning.current = true;
    slideTo(currentIndex - 1, true);
  };

  const handleTransitionEnd = () => {
    let next = currentIndex;
    if (currentIndex >= filteredCourses.length * 2) next = filteredCourses.length;
    else if (currentIndex < filteredCourses.length) next = filteredCourses.length * 2 - 1;
    if (next !== currentIndex) slideTo(next, false);
    isTransitioning.current = false;
  };

  const goToSlide = (i: number) => {
    if (isTransitioning.current) return;
    isTransitioning.current = true;
    slideTo(filteredCourses.length + i, true);
  };

  const normalizedIndex =
    filteredCourses.length === 0
      ? 0
      : ((currentIndex - filteredCourses.length) % filteredCourses.length + filteredCourses.length) %
        filteredCourses.length;

  // ────────────────────────────────────────────────────────────────────────
  return (
    <section className="py-20 bg-white dot-pattern overflow-hidden animate-fade-in" id="courses-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section Heading ── */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-primary font-sans text-xs font-black uppercase tracking-[0.25em] mb-3 block">
            OUR CURRICULUM
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-on-surface mb-4 leading-tight">
            What You Will Learn
          </h2>
          <p className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl mx-auto">
            Choose your preferred IT track, view our high-demand professional categories, and unlock instant special offers.
          </p>
        </div>

        {/* ── Category Filter Tabs ── */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {(['all', 'Graphic Design', 'Web Development', 'Digital Marketing'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-sans text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.15em] transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-primary text-white shadow-lg border border-primary'
                  : 'bg-slate-50 text-slate-600 border border-slate-200/60 hover:bg-slate-100 hover:text-primary hover:border-slate-300'
              }`}
            >
              {cat === 'all' ? 'All Courses' : cat}
            </button>
          ))}
        </div>

        {/* ── Carousel ── */}
        {filteredCourses.length > 0 && (
          <>
            <div className="relative mb-8 px-4 sm:px-14">

              {/* Prev button */}
              <button
                onClick={prevSlide}
                className="absolute left-0 sm:left-1 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-slate-200 hover:border-primary/30 bg-white hover:bg-primary/5 flex items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 z-20 cursor-pointer"
                aria-label="Previous Course"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </button>

              {/* Viewport */}
              <div className="overflow-hidden">
                {/* Track */}
                <div
                  onTransitionEnd={handleTransitionEnd}
                  className="flex"
                  style={{
                    transform: `translateX(-${currentIndex * (100 / cardsToShow)}%)`,
                    transition: animated ? 'transform 500ms cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
                    willChange: 'transform',
                  }}
                >
                  {extendedCourses.map((course, index) => (
                    <div
                      key={`${course.id}-${index}`}
                      className="flex-shrink-0 px-3 py-2"
                      style={{ width: `${100 / cardsToShow}%` }}
                    >
                      <div
                        onClick={() => onSelectCourse(course)}
                        className="shrink-0 group bg-white rounded-2xl overflow-hidden card-shadow border border-slate-100 card-shadow-hover flex flex-col h-full cursor-pointer transition-all duration-300"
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
                            <h3 className="font-display font-bold text-base text-on-surface mb-3 group-hover:text-primary transition-colors line-clamp-2 min-h-[3rem]">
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
                              className="w-full bg-primary hover:bg-primary-container text-white font-black text-[11.5px] uppercase tracking-wider py-3.5 rounded-full transition-all active:scale-95 duration-300 flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md cursor-pointer"
                            >
                              View Details
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next button */}
              <button
                onClick={nextSlide}
                className="absolute right-0 sm:right-1 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-slate-200 hover:border-primary/30 bg-white hover:bg-primary/5 flex items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 z-20 cursor-pointer"
                aria-label="Next Course"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </button>
            </div>

            {/* ── Dot indicators ── */}
            <div className="flex items-center justify-center gap-2 mb-16">
              {filteredCourses.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToSlide(i)}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${
                    normalizedIndex === i
                      ? 'w-6 h-2 bg-primary'
                      : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to course ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}

        {/* ── Freelancing & Outsourcing Banner ── */}
        <div
          className="rounded-2xl shadow-xl overflow-hidden relative p-8 md:p-12 border border-white/10 select-none isolation-isolate"
          style={{
            background: `radial-gradient(circle at top left, rgba(255,255,255,0.15), transparent 30%), linear-gradient(135deg, #00184b 0%, #012d7a 45%, #0b2e73 100%)`,
          }}
        >
          {/* Decorative overlays */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at top left, rgba(255,255,255,0.18), transparent 26%), radial-gradient(circle at 85% 25%, rgba(255,255,255,0.08), transparent 20%), linear-gradient(135deg, rgba(255,255,255,0.04), transparent 55%)',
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
                onClick={onBrowseAll}
                className="bg-secondary-container hover:bg-secondary-hover text-slate-950 font-black text-sm px-8 py-4 rounded-full shadow-lg transition-all active:scale-95 duration-300 flex items-center gap-2 cursor-pointer"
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
    </section>
  );
}
