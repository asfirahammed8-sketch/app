import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Star, Clock, AlertCircle, ChevronLeft, ChevronRight, X, SlidersHorizontal } from 'lucide-react';
import { COURSES } from '../data/courses';
import { Course, CourseCategory } from '../types';
import ParticleHeroBackground from './ParticleHeroBackground';
import ContentCard from './ContentCard';

interface CourseCatalogProps {
  onSelectCourse: (course: Course) => void;
}

// ── Constants ──────────────────────────────────────────────────────────────
const ITEMS_PER_PAGE = 6; // 2 full rows of 3 on desktop

const CATEGORIES: Array<CourseCategory | 'all'> = [
  'all',
  'Graphic Design',
  'Web Development',
  'Digital Marketing',
];

// ── Skeleton card ──────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 flex flex-col animate-pulse">
      <div className="aspect-video w-full bg-slate-200" />
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="h-3 w-24 bg-slate-200 rounded-full" />
        <div className="h-4 w-full bg-slate-200 rounded-full" />
        <div className="h-4 w-3/4 bg-slate-200 rounded-full" />
        <div className="h-3 w-28 bg-slate-100 rounded-full mt-1" />
        <div className="mt-auto space-y-2 pt-4 border-t border-slate-100">
          <div className="h-3 w-20 bg-slate-200 rounded-full" />
          <div className="h-10 w-full bg-slate-200 rounded-full" />
        </div>
      </div>
    </div>
  );
}

// ── Smart page range with ellipsis ─────────────────────────────────────────
function getPageRange(current: number, total: number): (number | '…')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, '…', total];
  if (current >= total - 3) return [1, '…', total - 4, total - 3, total - 2, total - 1, total];
  return [1, '…', current - 1, current, current + 1, '…', total];
}

// ── Main component ─────────────────────────────────────────────────────────
export default function CourseCatalog({ onSelectCourse }: CourseCatalogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory | 'all'>('all');
  const [isLoading, setIsLoading] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [hasPaginated, setHasPaginated] = useState(false);
  const [prevVisibleCount, setPrevVisibleCount] = useState(0);
  const [paginationMode, setPaginationMode] = useState<'loadmore' | 'paginate'>('loadmore');

  const gridRef = useRef<HTMLDivElement>(null);

  // ── Filter ──────────────────────────────────────────────────────────────
  const filteredCourses = COURSES.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryCount = (cat: CourseCategory | 'all') =>
    cat === 'all' ? COURSES.length : COURSES.filter(c => c.category === cat).length;

  // ── Reset on filter change ──────────────────────────────────────────────
  useEffect(() => {
    setCurrentPage(1);
    setHasPaginated(false);
    setPrevVisibleCount(0);
    setPaginationMode('loadmore');
  }, [searchQuery, selectedCategory]);

  // ── Derived pagination ──────────────────────────────────────────────────
  const totalPages = Math.ceil(filteredCourses.length / ITEMS_PER_PAGE);

  const visibleCourses = !hasPaginated
    ? filteredCourses.slice(0, ITEMS_PER_PAGE)
    : paginationMode === 'loadmore'
      ? filteredCourses.slice(0, currentPage * ITEMS_PER_PAGE)
      : filteredCourses.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const showLoadMore = !hasPaginated && filteredCourses.length > ITEMS_PER_PAGE;
  const showPagination = hasPaginated && totalPages > 1;

  const remainingCount = filteredCourses.length - visibleCourses.length;

  // ── Handlers ────────────────────────────────────────────────────────────
  const handleLoadMore = () => {
    setPrevVisibleCount(ITEMS_PER_PAGE);
    setHasPaginated(true);
    setPaginationMode('loadmore');
    setCurrentPage(2);
  };

  const handlePageChange = (page: number) => {
    if (page === currentPage) return;
    setIsLoading(true);
    setPrevVisibleCount(0);
    setPaginationMode('paginate');
    setCurrentPage(page);
    setTimeout(() => setIsLoading(false), 300);
    if (gridRef.current) {
      gridRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const pageRange = getPageRange(currentPage, totalPages);

  const resultStart = paginationMode === 'loadmore' || !hasPaginated
    ? 1
    : (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const resultEnd = paginationMode === 'loadmore' || !hasPaginated
    ? Math.min(visibleCourses.length, filteredCourses.length)
    : Math.min(currentPage * ITEMS_PER_PAGE, filteredCourses.length);

  return (
    <motion.section
      className="pb-16 bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* ── Hero ── */}
      <div className="relative pt-32 pb-40 px-4 text-center overflow-hidden isolation-isolate select-none">
        <ParticleHeroBackground />
        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tighter">
            Build Your Career with{' '}
            <span className="text-secondary-container relative inline-block">
              Practical Skills
              <span className="absolute bottom-1 left-0 w-full h-[6px] bg-secondary-container/20 rounded-full" />
            </span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed font-medium">
            Equip yourself with premium industry skills under expert mentors. Learn top-tier digital curriculum, build dynamic portfolios, and access active global freelancing opportunities.
          </p>
        </div>
      </div>

      {/* ── Search & Filter Bar ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 mb-10">
        <div className="bg-white/95 backdrop-blur rounded-2xl card-shadow p-5 sm:p-6 space-y-5 border border-border-subtle lg:sticky lg:top-24">

          <div className="flex flex-col xl:flex-row gap-3 items-stretch">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-12 py-3.5 rounded-2xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all font-sans text-sm bg-slate-50 placeholder:text-slate-400 shadow-inner"
                placeholder="Search courses by name or description…"
                type="text"
                aria-label="Search courses"
              />
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-primary/5 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                  Search
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(searchQuery || selectedCategory !== 'all') && (
                <button
                  onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                  className="shrink-0 flex items-center gap-2 px-4 py-3 rounded-2xl border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 font-sans text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <X className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
              <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">
                <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
                {filteredCourses.length} results
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 hide-scrollbar">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              const count = getCategoryCount(cat);
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-full font-sans text-xs font-black uppercase tracking-[0.15em] transition-all duration-200 border ${
                    isActive
                      ? 'bg-primary text-white border-primary shadow-md'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-primary/30 hover:text-primary hover:bg-primary/5'
                  }`}
                  aria-pressed={isActive}
                >
                  <span>{cat === 'all' ? 'All' : cat}</span>
                  <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-full leading-none ${
                    isActive ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <p className="font-sans text-sm text-slate-600">
              Browse curated programs designed for practical growth and career-ready outcomes.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {selectedCategory !== 'all' && (
                <span className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                  {selectedCategory}
                </span>
              )}
              {searchQuery && (
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600">
                  “{searchQuery}”
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Main content area ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {filteredCourses.length === 0 ? (
          /* Empty state */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-24 bg-slate-50 rounded-2xl border border-border-subtle max-w-xl mx-auto"
          >
            <AlertCircle className="w-14 h-14 text-slate-300 mx-auto mb-4" />
            <h3 className="font-display font-bold text-xl text-primary mb-2">No Courses Found</h3>
            <p className="font-sans text-sm text-on-surface-variant mb-6 max-w-xs mx-auto">
              {searchQuery
                ? `No courses match "${searchQuery}" in ${selectedCategory === 'all' ? 'any category' : selectedCategory}.`
                : `No courses in ${selectedCategory}.`}
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="bg-primary text-white px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wide hover:bg-primary-container transition-all shadow-md"
            >
              Reset Filters
            </button>
          </motion.div>

        ) : (
          <>
            {/* ── Results bar ── */}
            <div className="flex items-center justify-between mb-6 px-1">
              <p className="font-sans text-sm text-on-surface-variant">
                Showing{' '}
                <span className="font-bold text-on-surface">
                  {resultStart}–{resultEnd}
                </span>{' '}
                of{' '}
                <span className="font-bold text-on-surface">{filteredCourses.length}</span>{' '}
                course{filteredCourses.length !== 1 ? 's' : ''}
                {selectedCategory !== 'all' && (
                  <span className="ml-2 inline-flex items-center gap-1 bg-primary/8 text-primary text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border border-primary/15">
                    {selectedCategory}
                    <button onClick={() => setSelectedCategory('all')} className="ml-0.5 hover:text-primary-container">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </p>
              {hasPaginated && totalPages > 1 && (
                <p className="font-sans text-xs text-slate-400">
                  Page {currentPage} of {totalPages}
                </p>
              )}
            </div>

            {/* ── Grid ── */}
            <div
              ref={gridRef}
              id="courses-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10"
            >
              <AnimatePresence mode="popLayout">
                {isLoading
                  ? Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
                      <motion.div
                        key={`skeleton-${i}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, delay: i * 0.04 }}
                      >
                        <SkeletonCard />
                      </motion.div>
                    ))
                  : visibleCourses.map((course, index) => (
                      <motion.div
                        key={course.id + '-' + (paginationMode === 'paginate' ? currentPage : 'acc')}
                        layout
                        initial={index >= prevVisibleCount ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{
                          duration: 0.35,
                          delay: index >= prevVisibleCount ? (index - prevVisibleCount) * 0.07 : 0,
                          ease: [0.25, 1, 0.5, 1],
                        }}
                        onClick={() => onSelectCourse(course)}
                        className="cursor-pointer"
                      >
                        <ContentCard
                          image={course.image}
                          title={course.title}
                          description={course.description}
                          eyebrow={course.category}
                          badges={[{ label: course.label, tone: 'accent' }]}
                          topRightBadge={course.originalPrice > course.price ? `${Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% OFF` : undefined}
                          showOverlay
                          overlayLabel="Explore syllabus"
                          primaryLabel="View details"
                          secondaryLabel="Duration"
                          primaryIcon={<Clock className="h-3.5 w-3.5" />}
                          onCardClick={() => onSelectCourse(course)}
                          onPrimaryAction={() => onSelectCourse(course)}
                          onSecondaryAction={() => onSelectCourse(course)}
                          imageAlt={course.title}
                          layout
                        >
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <div className="flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1.5">
                              <Star className="h-3.5 w-3.5 fill-secondary-container text-secondary-container" />
                              <span className="font-bold text-slate-700">{course.rating}</span>
                              <span>({course.reviewCount})</span>
                            </div>
                            <div className="flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1.5">
                              <Clock className="h-3.5 w-3.5 text-primary" />
                              <span>{course.duration}</span>
                            </div>
                          </div>
                          <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-4">
                            <div>
                              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Starting from</div>
                              <div className="mt-1 flex items-baseline gap-2">
                                <span className="text-[10px] text-slate-400 line-through">৳{course.originalPrice.toLocaleString()}</span>
                                <span className="text-lg font-black text-primary">৳{course.price.toLocaleString()}</span>
                              </div>
                            </div>
                          </div>
                        </ContentCard>
                      </motion.div>
                    ))}
              </AnimatePresence>
            </div>

            {/* ── Load More ── */}
            <AnimatePresence>
              {showLoadMore && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  className="flex flex-col items-center gap-3 mb-10"
                >
                  {/* Progress bar */}
                  <div className="w-full max-w-xs bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-primary h-full rounded-full transition-all duration-500"
                      style={{ width: `${(visibleCourses.length / filteredCourses.length) * 100}%` }}
                    />
                  </div>
                  <p className="font-sans text-xs text-slate-400">
                    Showing {visibleCourses.length} of {filteredCourses.length} courses
                  </p>
                  <button
                    onClick={handleLoadMore}
                    className="flex items-center gap-2.5 bg-primary hover:bg-primary-container text-white font-black text-xs uppercase tracking-[0.18em] px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 mt-1"
                  >
                    <span>Load {Math.min(remainingCount, ITEMS_PER_PAGE)} More Courses</span>
                    <span className="bg-white/25 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                      +
                    </span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Pagination ── */}
            <AnimatePresence>
              {showPagination && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="flex flex-col items-center gap-4 mb-10"
                >
                  {/* Progress bar */}
                  <div className="w-full max-w-xs bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-primary h-full rounded-full transition-all duration-500"
                      style={{ width: `${(currentPage / totalPages) * 100}%` }}
                    />
                  </div>

                  {/* Page controls */}
                  <div className="flex items-center gap-1.5 flex-wrap justify-center">
                    {/* Prev */}
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="flex items-center gap-1 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-sans text-xs font-bold uppercase tracking-wider hover:border-primary/30 hover:text-primary hover:bg-primary/5 disabled:opacity-35 disabled:cursor-not-allowed transition-all duration-200 shadow-xs"
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span className="hidden sm:inline">Prev</span>
                    </button>

                    {/* Page numbers */}
                    {pageRange.map((page, i) =>
                      page === '…' ? (
                        <span key={`ellipsis-${i}`} className="w-9 h-9 flex items-center justify-center text-slate-400 text-sm font-bold">
                          …
                        </span>
                      ) : (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page as number)}
                          className={`w-9 h-9 rounded-xl font-sans text-sm font-black transition-all duration-200 border ${
                            currentPage === page
                              ? 'bg-primary text-white border-primary shadow-md scale-110'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-primary/30 hover:text-primary hover:bg-primary/5'
                          }`}
                          aria-label={`Page ${page}`}
                          aria-current={currentPage === page ? 'page' : undefined}
                        >
                          {page}
                        </button>
                      )
                    )}

                    {/* Next */}
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="flex items-center gap-1 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-sans text-xs font-bold uppercase tracking-wider hover:border-primary/30 hover:text-primary hover:bg-primary/5 disabled:opacity-35 disabled:cursor-not-allowed transition-all duration-200 shadow-xs"
                      aria-label="Next page"
                    >
                      <span className="hidden sm:inline">Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Page info */}
                  <p className="font-sans text-xs text-slate-400">
                    {paginationMode === 'loadmore'
                      ? `Showing 1–${Math.min(currentPage * ITEMS_PER_PAGE, filteredCourses.length)} of ${filteredCourses.length} courses`
                      : `Page ${currentPage} of ${totalPages} · ${filteredCourses.length} courses total`}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </motion.section>
  );
}
