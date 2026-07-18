import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  MapPin,
  Users,
  Play,
  Image as ImageIcon,
  ArrowRight,
  X,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  MessageCircle,
  Tv,
  Search,
  Filter,
  Share2,
  Copy,
  Check,
  Facebook
} from 'lucide-react';
import { EVENTS_DATA, CATEGORIES, EventData } from '../data/events';
import { getOptimizedImageUrl } from '../utils/imageOptimizer';
import ParticleHeroBackground from './ParticleHeroBackground';
import ContentCard from './ContentCard';

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Events');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);

  // ── Pagination ────────────────────────────────────────────────────────────
  const EVENTS_PER_PAGE = 6;
  const [currentPage, setCurrentPage] = useState(1);
  const [hasPaginated, setHasPaginated] = useState(false);
  const [prevVisibleCount, setPrevVisibleCount] = useState(0);
  const [paginationMode, setPaginationMode] = useState<'loadmore' | 'paginate'>('loadmore');
  const [isLoading, setIsLoading] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [sharingEvent, setSharingEvent] = useState<EventData | null>(null);
  const [copied, setCopied] = useState(false);

  const handleShareEvent = (event: EventData, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSharingEvent(event);
    setCopied(false);
  };

  const handleCopyLink = (event: EventData) => {
    const shareText = `🌟 Check out this incredible event at Dream IT Academy Naogaon: "${event.title}" on ${event.date}!\nView beautiful photo galleries and highlights here:\n${window.location.origin || 'https://dreamit.com'}?event=${event.id}`;
    navigator.clipboard.writeText(shareText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Handle body scroll locking when modal is open
  useEffect(() => {
    if (selectedEvent) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedEvent]);

  // Filtering & Searching logic
  const filteredEvents = EVENTS_DATA.filter((event) => {
    const matchesCategory =
      selectedCategory === 'All Events' ||
      event.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Reset pagination whenever search or category changes
  useEffect(() => {
    setCurrentPage(1);
    setHasPaginated(false);
    setPrevVisibleCount(0);
    setPaginationMode('loadmore');
  }, [searchQuery, selectedCategory]);

  // Pagination derived values
  const totalPages = Math.ceil(filteredEvents.length / EVENTS_PER_PAGE);

  // Before Load More: page 1 only.
  // After Load More: accumulate all items up to currentPage.
  // After page button click: show only that page slice.
  const visibleEvents = !hasPaginated
    ? filteredEvents.slice(0, EVENTS_PER_PAGE)
    : paginationMode === 'loadmore'
      ? filteredEvents.slice(0, currentPage * EVENTS_PER_PAGE)
      : filteredEvents.slice((currentPage - 1) * EVENTS_PER_PAGE, currentPage * EVENTS_PER_PAGE);

  const handleLoadMore = () => {
    setPrevVisibleCount(EVENTS_PER_PAGE);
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

  // Smart page range with ellipsis
  const getPageRange = (current: number, total: number): (number | '…')[] => {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    if (current <= 4) return [1, 2, 3, 4, 5, '…', total];
    if (current >= total - 3) return [1, '…', total - 4, total - 3, total - 2, total - 1, total];
    return [1, '…', current - 1, current, current + 1, '…', total];
  };
  const pageRange = getPageRange(currentPage, totalPages);

  // Handling category count calculation
  const getCategoryCount = (categoryName: string) => {
    if (categoryName === 'All Events') return EVENTS_DATA.length;
    return EVENTS_DATA.filter(e => e.category.toLowerCase() === categoryName.toLowerCase()).length;
  };

  const handleOpenEvent = (event: EventData) => {
    setSelectedEvent(event);
    setIsVideoPlaying(false);
    setActivePhotoIndex(null);
  };

  const handleNextPhoto = (photos: string[]) => {
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex + 1) % photos.length);
    }
  };

  const handlePrevPhoto = (photos: string[]) => {
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex - 1 + photos.length) % photos.length);
    }
  };

  return (
    <motion.div
      className="bg-slate-50 min-h-screen pb-24 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
    >
      {/* Immersive Page Hero Section (Stretches behind the transparent navigation bar) */}
      <div className="relative pt-32 pb-20 overflow-hidden border-b border-slate-800 text-white">
        <ParticleHeroBackground />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
              Events & Co-Curriculars
            </h1>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed">
              Explore photo galleries, workshop materials, video replays, and summaries of past bootcamps, contests, and practical masterclasses hosted by Dream IT.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative ambient nodes in the body */}
      <div className="absolute top-[400px] left-10 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-12 space-y-12">

        {/* Search and Filters Section */}
        <div className="bg-white/95 backdrop-blur rounded-2xl p-6 border border-slate-200/60 shadow-xs space-y-6 lg:sticky lg:top-24">
          <div className="flex flex-col md:flex-row gap-4 items-stretch justify-between">
            {/* Active Search with Search Count Indicator */}
            <div className="relative flex-1 max-w-lg">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search events by title, description, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50/80 text-slate-800 placeholder-slate-400 font-sans text-sm pl-12 pr-28 py-3.5 rounded-xl border border-slate-200/85 hover:border-slate-300 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all shadow-inner"
              />

              {/* Inner input badges/actions */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition-colors cursor-pointer"
                    title="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <span className="font-sans text-[10px] font-extrabold uppercase tracking-wider bg-slate-200/60 text-slate-600 px-2.5 py-1 rounded-md shrink-0">
                  {filteredEvents.length} {filteredEvents.length === 1 ? 'Event' : 'Events'}
                </span>
              </div>
            </div>

            {/* Results brief statement or quick clear of both filters */}
            {(searchQuery || selectedCategory !== 'All Events') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All Events');
                }}
                className="font-sans text-xs font-bold text-red-500 hover:text-red-600 transition-colors flex items-center gap-1.5 px-4 py-2.5 rounded-xl hover:bg-red-50/50 self-start md:self-center cursor-pointer border border-transparent hover:border-red-100/50"
              >
                <X className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            )}
          </div>

          {/* Premium Category Navigation Panel */}
          <div className="border-t border-slate-100 pt-5">
            <div className="flex items-center gap-2 mb-3 text-slate-400">
              <Filter className="w-4 h-4 text-primary/70" />
              <span className="font-sans text-xs font-black uppercase tracking-widest text-slate-400">Filter by Category</span>
            </div>

            {/* Horizontal sliding categories row with counts */}
            <div
              className="flex gap-2 overflow-x-auto pb-2 scroll-smooth no-scrollbar"
              style={{
                msOverflowStyle: 'none',
                scrollbarWidth: 'none',
              }}
            >
              <style>{`
                .no-scrollbar::-webkit-scrollbar {
                  display: none;
                }
              `}</style>

              {CATEGORIES.map((cat, idx) => {
                const isActive = selectedCategory.toLowerCase() === cat.toLowerCase();
                const count = getCategoryCount(cat);

                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedCategory(cat)}
                    className={`group shrink-0 rounded-full border px-4 py-2.5 font-sans text-xs sm:text-sm font-bold tracking-wide transition-all active:scale-95 cursor-pointer flex items-center gap-2 ${
                      isActive
                        ? 'border-primary bg-primary text-white shadow-md hover:bg-primary/95'
                        : 'border-slate-200/60 bg-slate-50 text-slate-600 hover:border-primary/30 hover:bg-primary/5 hover:text-primary'
                    }`}
                  >
                    <span>{cat}</span>
                    <span className={`inline-flex items-center justify-center text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-200/70 text-slate-500 group-hover:bg-slate-300/60'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Results bar ── */}
        {filteredEvents.length > 0 && (
          <div className="flex items-center justify-between px-1 -mb-4">
            <p className="font-sans text-sm text-on-surface-variant">
              Showing{' '}
              <span className="font-bold text-on-surface">
                {paginationMode === 'loadmore' || !hasPaginated ? 1 : (currentPage - 1) * EVENTS_PER_PAGE + 1}–{paginationMode === 'loadmore' || !hasPaginated
                  ? Math.min(visibleEvents.length, filteredEvents.length)
                  : Math.min(currentPage * EVENTS_PER_PAGE, filteredEvents.length)}
              </span>{' '}
              of{' '}
              <span className="font-bold text-on-surface">{filteredEvents.length}</span>{' '}
              event{filteredEvents.length !== 1 ? 's' : ''}
              {selectedCategory !== 'All Events' && (
                <span className="ml-2 inline-flex items-center gap-1 bg-primary/8 text-primary text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border border-primary/15">
                  {selectedCategory}
                  <button onClick={() => setSelectedCategory('All Events')} className="ml-0.5 hover:text-primary-container">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </p>
            {hasPaginated && totalPages > 1 && (
              <p className="font-sans text-xs text-slate-400">Page {currentPage} of {totalPages}</p>
            )}
          </div>
        )}

        {/* ── Grid ── */}
        <div
          ref={gridRef}
          id="events-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {isLoading
              ? Array.from({ length: EVENTS_PER_PAGE }).map((_, i) => (
                  <motion.div
                    key={`skeleton-${i}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, delay: i * 0.04 }}
                    className="bg-white rounded-3xl overflow-hidden border border-slate-200/75 flex flex-col animate-pulse"
                  >
                    <div className="aspect-[16/10] w-full bg-slate-200" />
                    <div className="p-6 flex flex-col gap-3">
                      <div className="h-3 w-24 bg-slate-200 rounded-full" />
                      <div className="h-5 w-full bg-slate-200 rounded-full" />
                      <div className="h-4 w-3/4 bg-slate-100 rounded-full" />
                      <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between">
                        <div className="h-3 w-20 bg-slate-200 rounded-full" />
                        <div className="h-3 w-16 bg-slate-200 rounded-full" />
                      </div>
                    </div>
                  </motion.div>
                ))
              : visibleEvents.map((event, index) => (
                  <motion.div
                    key={event.id + '-' + (paginationMode === 'paginate' ? currentPage : 'acc')}
                    layout
                    initial={index >= prevVisibleCount ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{
                      duration: 0.35,
                      delay: index >= prevVisibleCount ? (index - prevVisibleCount) * 0.07 : 0,
                      ease: [0.25, 1, 0.5, 1],
                    }}
                    className="cursor-pointer"
                  >
                    <ContentCard
                      image={getOptimizedImageUrl(event.image, { width: 500 })}
                      title={event.title}
                      description={event.summary}
                      eyebrow={event.category}
                      badges={[{ label: event.videoAvailable ? 'Featured video' : 'Gallery ready', tone: event.videoAvailable ? 'success' : 'neutral' }]}
                      topRightBadge={`${event.photoCount} photos`}
                      showOverlay
                      overlayLabel="Open story"
                      primaryLabel="Explore event"
                      secondaryLabel="Share"
                      primaryIcon={<ArrowRight className="h-3.5 w-3.5" />}
                      onCardClick={() => handleOpenEvent(event)}
                      secondaryIcon={<Share2 className="h-3.5 w-3.5" />}
                      onPrimaryAction={() => handleOpenEvent(event)}
                      onSecondaryAction={(e) => handleShareEvent(event, e as unknown as React.MouseEvent)}
                      imageAlt={event.title}
                      layout
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <div className="flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1.5">
                          <Calendar className="h-3.5 w-3.5 text-primary" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1.5">
                          <MapPin className="h-3.5 w-3.5 text-primary" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </ContentCard>
                  </motion.div>
                ))}
          </AnimatePresence>
        </div>

        {/* ── Load More ── */}
        <AnimatePresence>
          {!hasPaginated && filteredEvents.length > EVENTS_PER_PAGE && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="flex flex-col items-center gap-3"
            >
              {/* Progress bar */}
              <div className="w-full max-w-xs bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-primary h-full rounded-full transition-all duration-500"
                  style={{ width: `${(visibleEvents.length / filteredEvents.length) * 100}%` }}
                />
              </div>
              <p className="font-sans text-xs text-slate-400">
                Showing {visibleEvents.length} of {filteredEvents.length} events
              </p>
              <button
                onClick={handleLoadMore}
                className="flex items-center gap-2.5 bg-primary hover:bg-primary-container text-white font-black text-xs uppercase tracking-[0.18em] px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 mt-1"
              >
                <span>Load {Math.min(filteredEvents.length - visibleEvents.length, EVENTS_PER_PAGE)} More Events</span>
                <span className="bg-white/25 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">+</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Pagination ── */}
        <AnimatePresence>
          {hasPaginated && totalPages > 1 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex flex-col items-center gap-4"
            >
              {/* Progress bar */}
              <div className="w-full max-w-xs bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-primary h-full rounded-full transition-all duration-500"
                  style={{ width: `${(currentPage / totalPages) * 100}%` }}
                />
              </div>

              {/* Controls */}
              <div className="flex items-center gap-1.5 flex-wrap justify-center">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-sans text-xs font-bold uppercase tracking-wider hover:border-primary/30 hover:text-primary hover:bg-primary/5 disabled:opacity-35 disabled:cursor-not-allowed transition-all duration-200 shadow-xs"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                {pageRange.map((page, i) =>
                  page === '…' ? (
                    <span key={`ellipsis-${i}`} className="w-9 h-9 flex items-center justify-center text-slate-400 text-sm font-bold">…</span>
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

              <p className="font-sans text-xs text-slate-400">
                {paginationMode === 'loadmore'
                  ? `Showing 1–${Math.min(currentPage * EVENTS_PER_PAGE, filteredEvents.length)} of ${filteredEvents.length} events`
                  : `Page ${currentPage} of ${totalPages} · ${filteredEvents.length} events total`}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200/60 shadow-xs max-w-md mx-auto space-y-4">
            <Search className="w-12 h-12 text-slate-300 mx-auto" />
            <div className="space-y-1">
              <h5 className="font-display font-bold text-slate-900 text-base">No Matching Events</h5>
              <p className="font-sans text-xs text-slate-500 leading-relaxed">
                We couldn't find any events matching "{searchQuery}" under {selectedCategory}. Try another keyword!
              </p>
            </div>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All Events');
              }}
              className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-sans font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
            >
              Clear Search & Filter
            </button>
          </div>
        )}

      </div>

      {/* Immersive Dedicated Event Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <div
            onClick={(e) => {
              if (!(e.target as HTMLElement).closest('#event-modal-card')) {
                setSelectedEvent(null);
              }
            }}
            className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-md flex justify-center p-0 sm:p-4 md:p-6 lg:p-10"
          >
            <motion.div
              id="event-modal-card"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-50 w-full max-w-5xl rounded-none sm:rounded-3xl shadow-2xl overflow-hidden relative border border-slate-100 flex flex-col h-fit my-auto"
            >

              {/* Close Button */}
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 z-40 bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 w-9 h-9 rounded-full flex items-center justify-center transition-all active:scale-90 border border-slate-200 shadow-sm cursor-pointer"
                aria-label="Close panel"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Event Hero Banner */}
              <div className="relative aspect-[21/9] min-h-[220px] bg-slate-950">
                <img
                  src={getOptimizedImageUrl(selectedEvent.image, { width: 1400 })}
                  alt={selectedEvent.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-60"
                />

                {/* Visual gradient wash over image */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Breadcrumbs & Badge */}
                <div className="absolute bottom-6 left-6 right-6 space-y-2">
                  <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 font-sans text-[10px] font-black uppercase tracking-widest">
                    {selectedEvent.category}
                  </span>
                  <h3 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-white tracking-tight leading-tight max-w-3xl">
                    {selectedEvent.title}
                  </h3>
                </div>
              </div>

              {/* Quick info metadata strip */}
              <div className="bg-white border-b border-slate-200/50 px-6 sm:px-8 py-4 flex flex-wrap items-center gap-4 text-xs font-sans text-slate-600 font-medium">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary shrink-0" />
                  <span>Date: <strong className="text-slate-900">{selectedEvent.date}</strong></span>
                </div>
              </div>

              {/* Modal Core Contents: Simplified Clean Layout */}
              <div className="p-6 sm:p-8 md:p-10 max-w-4xl mx-auto w-full space-y-10">

                {/* Main Content Block */}
                <div className="space-y-10">

                  {/* Event Story Section */}
                  <div className="space-y-3">
                    <h4 className="font-display font-black text-lg sm:text-xl text-slate-900 border-b border-slate-200/60 pb-2">
                      Event Summary & Highlights
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                      {selectedEvent.story}
                    </p>
                  </div>

                  {/* Video Highlights Section */}
                  {selectedEvent.videoAvailable && (
                    <div className="space-y-4">
                      <h4 className="font-display font-black text-lg sm:text-xl text-slate-900 border-b border-slate-200/60 pb-2 flex items-center gap-2">
                        <Tv className="w-5 h-5 text-primary" />
                        Live Event Broadcast & Recap
                      </h4>

                      <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 relative border border-slate-800 shadow-sm group">
                        {!isVideoPlaying ? (
                          <>
                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10 bg-slate-950/70">
                              <button
                                onClick={() => setIsVideoPlaying(true)}
                                className="w-16 h-16 rounded-full bg-primary hover:bg-primary-container text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95 duration-300 cursor-pointer"
                                aria-label="Play recap video"
                              >
                                <Play className="w-6 h-6 fill-white ml-1" />
                              </button>
                              <p className="font-sans text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                                Play 2-Minute Highlight Broadcast
                              </p>
                            </div>
                            <img
                              src={getOptimizedImageUrl(selectedEvent.image, { width: 800 })}
                              alt="Video cover"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover opacity-40 absolute inset-0"
                            />
                          </>
                        ) : (
                          <iframe
                            src={`${selectedEvent.videoUrl}?autoplay=1`}
                            title="Recap Video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full border-0 absolute inset-0"
                          />
                        )}
                      </div>
                    </div>
                  )}

                  {/* Photo Album grid */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                      <h4 className="font-display font-black text-lg sm:text-xl text-slate-900">
                        Event Photo Album
                      </h4>
                      <span className="font-sans text-xs text-slate-400 font-bold uppercase tracking-wider">
                        {selectedEvent.galleryPhotos.length} Snapshots
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                      {selectedEvent.galleryPhotos.map((photo, idx) => (
                        <div
                          key={idx}
                          onClick={() => setActivePhotoIndex(idx)}
                          className="relative aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200/40 shadow-3xs cursor-pointer group hover:border-primary/40"
                        >
                          <img
                            src={getOptimizedImageUrl(photo, { width: 300 })}
                            alt={`Gallery photo ${idx + 1}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <ImageIcon className="w-5 h-5 text-white" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Clean Bottom Actions */}
                  <div className="pt-8 border-t border-slate-200/50 flex justify-center">
                    <button
                      onClick={() => setSelectedEvent(null)}
                      className="px-8 py-3 bg-slate-900 hover:bg-slate-800 text-white font-sans text-xs font-bold uppercase tracking-widest rounded-xl transition-all active:scale-95 cursor-pointer shadow-md"
                    >
                      Close Details
                    </button>
                  </div>

                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Lightbox Photo Viewer */}
      <AnimatePresence>
        {selectedEvent && activePhotoIndex !== null && (
          <div
            onClick={(e) => {
              const isImage = (e.target as HTMLElement).tagName === 'IMG';
              const isButton = (e.target as HTMLElement).closest('button');
              if (!isImage && !isButton) {
                setActivePhotoIndex(null);
              }
            }}
            className="fixed inset-0 z-60 bg-slate-950/95 flex flex-col items-center justify-center p-4"
          >

            {/* Overlay indicators & Close buttons */}
            <button
              onClick={() => setActivePhotoIndex(null)}
              className="absolute top-6 right-6 z-40 bg-slate-900/80 hover:bg-slate-900 text-white p-3 rounded-full border border-white/10 transition-colors cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Slider Frame */}
            <div className="relative w-full max-w-4xl max-h-[80vh] flex items-center justify-center">
              {/* Prev Button */}
              <button
                onClick={() => handlePrevPhoto(selectedEvent.galleryPhotos)}
                className="absolute left-4 z-30 bg-slate-900/80 hover:bg-slate-900 text-white p-3 rounded-full border border-white/10 transition-all active:scale-95 cursor-pointer"
                aria-label="Previous Photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <img
                src={getOptimizedImageUrl(selectedEvent.galleryPhotos[activePhotoIndex], { width: 1200 })}
                alt={`Expanded slide ${activePhotoIndex + 1}`}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[75vh] object-contain rounded-xl border border-white/5 shadow-2xl"
              />

              {/* Next Button */}
              <button
                onClick={() => handleNextPhoto(selectedEvent.galleryPhotos)}
                className="absolute right-4 z-30 bg-slate-900/80 hover:bg-slate-900 text-white p-3 rounded-full border border-white/10 transition-all active:scale-95 cursor-pointer"
                aria-label="Next Photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Caption */}
            <div className="mt-6 text-center space-y-1">
              <p className="font-sans text-xs font-black uppercase tracking-widest text-amber-400">
                Photo {activePhotoIndex + 1} of {selectedEvent.galleryPhotos.length}
              </p>
              <p className="font-sans text-sm text-slate-300 font-medium">
                {selectedEvent.title} — Live Moment Snapshot
              </p>
            </div>

          </div>
        )}
      </AnimatePresence>

      {/* Premium Dedicated Direct Share Modal */}
      <AnimatePresence>
        {sharingEvent && (
          <div
            onClick={(e) => {
              if (!(e.target as HTMLElement).closest('#direct-share-card')) {
                setSharingEvent(null);
              }
            }}
            className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex justify-center p-4 md:p-6"
          >
            <motion.div
              id="direct-share-card"
              initial={{ opacity: 0, scale: 0.98, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 20 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden my-auto border border-slate-100 flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] text-primary font-black uppercase tracking-wider block">Share Event Spotlight</span>
                  <h3 className="font-display font-black text-xl text-slate-900 tracking-tight">Spread the Word</h3>
                </div>
                <button
                  onClick={() => setSharingEvent(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Event preview graphic block */}
              <div className="p-6 bg-slate-50 border-b border-slate-100 space-y-4">
                <p className="font-sans text-[11px] font-black uppercase tracking-widest text-slate-400">Share Card Preview</p>
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex gap-4 p-4">
                  <div className="w-24 h-20 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                    <img
                      src={getOptimizedImageUrl(sharingEvent.image, { width: 200 })}
                      alt={sharingEvent.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <span className="bg-secondary-container text-slate-950 text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-sm inline-block">
                      {sharingEvent.category}
                    </span>
                    <h4 className="font-display font-black text-sm text-slate-900 truncate tracking-tight">{sharingEvent.title}</h4>
                    <p className="font-sans text-[11px] text-slate-500 font-medium">{sharingEvent.date} • {sharingEvent.location}</p>
                  </div>
                </div>
              </div>

              {/* Action grid */}
              <div className="p-6 space-y-5">
                <div className="space-y-2">
                  <label className="font-sans text-xs font-bold text-slate-600 block">Invitation Message</label>
                  <div className="relative">
                    <textarea
                      readOnly
                      value={`🌟 Check out this incredible event at Dream IT Academy Naogaon: "${sharingEvent.title}" on ${sharingEvent.date}!\n\nView beautiful photo galleries and highlights here:\n${window.location.origin || 'https://dreamit.com'}?event=${sharingEvent.id}`}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-600 font-sans font-medium h-24 focus:outline-none resize-none"
                    />
                    <button
                      onClick={() => handleCopyLink(sharingEvent)}
                      className="absolute bottom-3 right-3 bg-primary hover:bg-primary-container text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-1 cursor-pointer transition-all active:scale-95 shadow-xs"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="font-sans text-xs font-bold text-slate-600">Quick Share Platforms</p>
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.origin || 'https://dreamit.com')}?event=${sharingEvent.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 text-center"
                    >
                      <Facebook className="w-4 h-4 fill-white shrink-0" />
                      Facebook Feed
                    </a>
                    <a
                      href="https://m.me/dreamit"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold uppercase tracking-wider py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 text-center"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      Messenger Chat
                    </a>
                  </div>
                </div>
              </div>

              {/* Footer info */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
                <p className="font-sans text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Dream IT Academy • Building Dynamic Talents</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
