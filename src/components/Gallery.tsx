import React, { useState, useEffect } from 'react';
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
  Share2,
  Copy,
  Check,
  Facebook
} from 'lucide-react';
import { EVENTS_DATA, EventData } from '../data/events';
import { getOptimizedImageUrl } from '../utils/imageOptimizer';

interface GalleryProps {
  onViewAllEvents: () => void;
}

export default function Gallery({ onViewAllEvents }: GalleryProps) {
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);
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

  // Take only the top 3 high-fidelity events for the Homepage
  const homepageEvents = EVENTS_DATA.slice(0, 3);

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
    <motion.section
      id="our-events"
      className="py-24 bg-slate-50 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.55, ease: [0.26, 1, 0.3, 1] }}
    >
      {/* Subtle graphic nodes in back */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-secondary-container/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* 1. Section Header */}
        <div className="max-w-2xl space-y-4 mb-16">
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight leading-none">
            Events & Practical Workshops
          </h2>
          <p className="font-sans text-base text-slate-600">
            Discover how Dream IT Academy is fostering a dynamic, world-class tech and freelancing ecosystem in Naogaon through bootcamps, masterclasses, and networking sessions.
          </p>
        </div>

        {/* 2. Three Column High-Fidelity Event Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {homepageEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/75 hover:border-primary/20 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Image Block */}
              <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                <img
                  src={getOptimizedImageUrl(event.image, { width: 500 })}
                  alt={event.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                />

                {/* Category overlay label */}
                <span className="absolute top-4 left-4 bg-slate-950/85 backdrop-blur-xs text-white font-sans text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md">
                  {event.category}
                </span>

                {/* Video Badge */}
                {event.videoAvailable && (
                  <span className="absolute top-4 right-4 bg-emerald-600 text-white font-sans text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md flex items-center gap-1 shadow-xs">
                    <Play className="w-2.5 h-2.5 fill-white" />
                    Video Highlights
                  </span>
                )}

                {/* Desktop Hover Controller Overlay */}
                <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-center items-center gap-3 p-4 z-10">
                  <button
                    onClick={() => handleOpenEvent(event)}
                    className="px-5 py-2.5 bg-white text-slate-950 font-sans text-xs font-black uppercase tracking-wider rounded-lg shadow-sm hover:bg-slate-50 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-primary" />
                    View Event Details
                  </button>
                  {event.videoAvailable && (
                    <button
                      onClick={() => {
                        handleOpenEvent(event);
                        setTimeout(() => setIsVideoPlaying(true), 200);
                      }}
                      className="px-5 py-2.5 bg-transparent text-white border border-white/20 font-sans text-xs font-black uppercase tracking-wider rounded-lg hover:bg-white/10 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Play className="w-3 h-3 fill-white" />
                      Watch Video
                    </button>
                  )}
                </div>
              </div>

              {/* Metadata & Content Body */}
              <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-slate-400 font-sans text-xs font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{event.date}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-500 font-bold">{event.photoCount} photos</span>
                  </div>

                  <h4
                    onClick={() => handleOpenEvent(event)}
                    className="font-display font-black text-lg text-slate-900 hover:text-primary transition-colors duration-200 line-clamp-2 leading-snug tracking-tight cursor-pointer"
                  >
                    {event.title}
                  </h4>

                  <p className="font-sans text-xs sm:text-sm text-slate-500 line-clamp-2 leading-relaxed">
                    {event.summary}
                  </p>
                </div>

                {/* Footer Section */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    onClick={(e) => handleShareEvent(event, e)}
                    className="text-slate-500 hover:text-primary font-sans text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shrink-0 group transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5 group-hover:scale-110 transition-transform text-slate-400 group-hover:text-primary" />
                    Share Event
                  </button>
                  <button
                    onClick={() => handleOpenEvent(event)}
                    className="text-primary hover:text-primary-container font-sans text-xs font-black uppercase tracking-wider flex items-center gap-1 group/link cursor-pointer shrink-0"
                  >
                    Learn Story
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 3. Footer Redirect Row */}
        <div className="mt-16 text-center">
          <button
            onClick={onViewAllEvents}
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-container text-white font-sans font-black text-xs uppercase tracking-widest rounded-xl shadow-md hover:shadow-lg transition-all duration-300 active:scale-95 group cursor-pointer"
          >
            <span>Explore All Academy Events</span>
            <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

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
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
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

    </motion.section>
  );
}
