import React, { useEffect, useState, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Star, Clock, Users } from 'lucide-react';
import { Course } from '../types';

interface CourseCarouselProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
}

const studentCounts = ['4,700+', '6,000+', '5,000+', '1,600+', '3,200+', '2,800+'];

const labelColors: Record<string, string> = {
  DESIGN: 'bg-purple-100 text-purple-700',
  DEVELOPMENT: 'bg-blue-100 text-blue-700',
  MARKETING: 'bg-green-100 text-green-700',
};

export default function CourseCarousel({ courses, onSelectCourse }: CourseCarouselProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [cardWidth, setCardWidth] = useState(0);
  const [visibleSlides, setVisibleSlides] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(courses.length);
  const [animated, setAnimated] = useState(false);
  const isTransitioning = useRef(false);

  // Recalculate card width on resize
  const recalc = useCallback(() => {
    if (!wrapperRef.current) return;
    const cols = window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;
    setVisibleSlides(cols);
    setCardWidth(wrapperRef.current.offsetWidth / cols);
  }, []);

  useEffect(() => {
    recalc();
    const ro = new ResizeObserver(recalc);
    if (wrapperRef.current) ro.observe(wrapperRef.current);
    return () => ro.disconnect();
  }, [recalc]);

  // Reset to middle copy when courses list changes (e.g. filter)
  useEffect(() => {
    isTransitioning.current = false;
    setAnimated(false);
    setCurrentIndex(courses.length);
  }, [courses.length]);

  const slideTo = (nextIndex: number, withAnimation: boolean) => {
    setAnimated(withAnimation);
    setCurrentIndex(nextIndex);
  };

  const nextSlide = () => {
    if (isTransitioning.current || courses.length === 0) return;
    isTransitioning.current = true;
    slideTo(currentIndex + 1, true);
  };

  const prevSlide = () => {
    if (isTransitioning.current || courses.length === 0) return;
    isTransitioning.current = true;
    slideTo(currentIndex - 1, true);
  };

  // After animation ends, silently jump to the middle copy for infinite loop
  const handleTransitionEnd = () => {
    let next = currentIndex;
    if (currentIndex >= courses.length * 2) next = courses.length;
    else if (currentIndex < courses.length) next = courses.length * 2 - 1;

    if (next !== currentIndex) {
      slideTo(next, false); // jump without animation
    }
    isTransitioning.current = false;
  };

  const goToSlide = (i: number) => {
    if (isTransitioning.current) return;
    isTransitioning.current = true;
    slideTo(courses.length + i, true);
  };

  if (courses.length === 0) return null;

  const extendedCourses = [...courses, ...courses, ...courses];
  const translateX = -(currentIndex * cardWidth);
  const normalizedIndex =
    ((currentIndex - courses.length) % courses.length + courses.length) % courses.length;

  return (
    <div className="relative py-10 bg-slate-50 rounded-2xl">
      {/* Prev Button */}
      <button
        type="button"
        onClick={prevSlide}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white p-3 shadow-lg border border-slate-200 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-300 hover:scale-110 transition-all duration-200"
        aria-label="Previous course"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Next Button */}
      <button
        type="button"
        onClick={nextSlide}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white p-3 shadow-lg border border-slate-200 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-300 hover:scale-110 transition-all duration-200"
        aria-label="Next course"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Viewport — clips the overflowing slides */}
      <div className="px-10 sm:px-12">
        <div ref={wrapperRef} className="overflow-hidden">
          {/* Track — slides horizontally */}
          <div
            onTransitionEnd={handleTransitionEnd}
            style={{
              display: 'flex',
              transform: `translateX(${translateX}px)`,
              transition: animated ? 'transform 500ms cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
              willChange: 'transform',
            }}
          >
            {extendedCourses.map((course, index) => (
              <div
                key={`${course.id}-${index}`}
                style={{ minWidth: cardWidth || `${100 / visibleSlides}%` }}
                className="px-3 flex-shrink-0"
              >
                <div
                  onClick={() => onSelectCourse(course)}
                  className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden group h-full flex flex-col"
                >
                  {/* Course Image */}
                  <div className="relative h-44 overflow-hidden bg-slate-100 flex-shrink-0">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <span
                      className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        labelColors[course.label] ?? 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {course.label}
                    </span>
                    {course.originalPrice > course.price && (
                      <span className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                        {Math.round(
                          ((course.originalPrice - course.price) / course.originalPrice) * 100
                        )}% OFF
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-bold text-base text-gray-800 line-clamp-2 leading-snug mb-3 group-hover:text-indigo-600 transition-colors">
                      {course.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-4">
                      <span className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-gray-700">{course.rating}</span>
                        <span>({course.reviewCount})</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {course.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        {studentCounts[index % studentCounts.length]}
                      </span>
                    </div>

                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-black text-indigo-600">
                          ৳{course.price.toLocaleString()}
                        </span>
                        {course.originalPrice > course.price && (
                          <span className="text-xs text-slate-400 line-through">
                            ৳{course.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCourse(course);
                        }}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-indigo-700 active:scale-95 transition-all"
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
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-6">
        {courses.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className={`rounded-full transition-all duration-300 ${
              normalizedIndex === i
                ? 'w-6 h-2 bg-indigo-600'
                : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
