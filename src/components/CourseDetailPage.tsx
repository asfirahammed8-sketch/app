import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft, Star, Clock, Award, CheckCircle2,
  Users, Send, Check, ShieldCheck, Laptop, Sparkles, Download, FileText,
  ZoomIn, ZoomOut, Printer, ChevronLeft, ChevronRight, MessageCircle
} from 'lucide-react';
import { Course } from '../types';
import ParticleHeroBackground from './ParticleHeroBackground';

interface CourseDetailPageProps {
  course: Course;
  onBack: () => void;
}

export default function CourseDetailPage({ course, onBack }: CourseDetailPageProps) {
  const [activeModule, setActiveModule] = useState<number | null>(0);
  const [pdfPage, setPdfPage] = useState(1);
  const [pdfZoom, setPdfZoom] = useState(100);

  // Specific Tools per Category
  const getToolsUsed = (category: string) => {
    switch (category) {
      case 'Graphic Design':
        return ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'Figma', 'After Effects', 'Premiere Pro'];
      case 'Web Development':
        return ['HTML5 & CSS3', 'Tailwind CSS', 'React.js', 'Node.js & Express', 'MongoDB', 'Git & GitHub', 'PostgreSQL', 'Vercel/Render'];
      case 'Digital Marketing':
        return ['Google Analytics 4', 'Meta Ads Manager', 'Ahrefs / SEMrush', 'Google Search Console', 'MailChimp', 'Canva Pro', 'WordPress SEO'];
      default:
        return ['Figma', 'Slack', 'GitHub', 'Trello'];
    }
  };

  return (
    <motion.section
      className="bg-slate-50 min-h-screen pb-20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.26, 1, 0.3, 1] }}
    >

      {/* Course Detail Hero Banner */}
      <div className="relative text-white pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden select-none isolation-isolate">
        <ParticleHeroBackground />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Back button */}
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white font-sans text-xs font-bold uppercase tracking-widest mb-8 bg-white/10 hover:bg-white/20 px-4 py-2.5 rounded-full transition-all active:scale-95 border border-white/15"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Course List
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Title Block */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-secondary-container text-slate-950 text-[10px] font-black uppercase tracking-[0.25em] px-3.5 py-2 rounded-sm border border-white/10 shadow-xs">
                  {course.label}
                </span>
                <span className="bg-white/10 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3.5 py-2 rounded-sm border border-white/10 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#fdbb14] animate-pulse" />
                  Globally Recognized Syllabus
                </span>
              </div>

              <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1] tracking-tighter">
                {course.title}
              </h1>

              <p className="font-sans text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl font-medium">
                {course.description}
              </p>

              {/* Rating + duration specs */}
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs sm:text-sm text-white/90">
                <div className="flex items-center gap-1.5">
                  <Star className="w-5 h-5 text-[#fdbb14] fill-[#fdbb14]" />
                  <span className="font-bold text-white">{course.rating}</span>
                  <span className="text-white/75">({course.reviewCount} Ratings)</span>
                </div>
                <div className="w-1.5 h-1.5 bg-white/30 rounded-full hidden sm:block" />
                <div className="flex items-center gap-1.5">
                  <Clock className="w-5 h-5 text-[#fdbb14]" />
                  <span className="font-bold uppercase tracking-wider text-[11px] text-white/80">Duration:</span>
                  <span className="font-bold">{course.duration}</span>
                </div>
                <div className="w-1.5 h-1.5 bg-white/30 rounded-full hidden sm:block" />
                <div className="flex items-center gap-1.5">
                  <Users className="w-5 h-5 text-[#fdbb14]" />
                  <span className="font-semibold">Batch Limit: 25 Students max</span>
                </div>
              </div>
            </div>

            {/* Course Feature Card with Pricing */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 text-on-surface card-shadow relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-secondary-container text-slate-950 text-[9px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-bl-xl shadow-xs">
                  50% Discount Active
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg sm:text-xl text-slate-400 line-through decoration-slate-400 font-black block tracking-wide">
                        ৳{course.originalPrice.toLocaleString()} BDT
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">(Original Price)</span>
                    </div>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="font-display font-black text-4xl sm:text-5xl text-primary">
                        ৳{course.price.toLocaleString()}
                      </span>
                      <span className="text-xs font-black uppercase tracking-widest text-primary bg-primary/5 px-2.5 py-1 rounded-sm border border-primary/10">
                        BDT (One-Time)
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-semibold mt-2.5 leading-relaxed">
                      *Includes lifetime lab access, certificates, and job placement support modules. No hidden charges.
                    </p>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3.5 border-t border-slate-100 pt-6">
                    <h3 className="font-sans text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                      What is included in this seat:
                    </h3>
                    <ul className="space-y-2.5 text-xs sm:text-sm">
                      {course.features.map((feature, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start">
                          <CheckCircle2 className="w-4.5 h-4.5 text-[#22c55e] shrink-0 mt-0.5" />
                          <span className="text-slate-600 font-medium leading-tight">{feature}</span>
                        </li>
                      ))}
                      <li className="flex gap-2.5 items-start">
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#22c55e] shrink-0 mt-0.5" />
                        <span className="text-slate-600 font-medium leading-tight">Verifiable Online Certification</span>
                      </li>
                      <li className="flex gap-2.5 items-start">
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#22c55e] shrink-0 mt-0.5" />
                        <span className="text-slate-600 font-medium leading-tight">24/7 Private Discord Student Lounge</span>
                      </li>
                    </ul>
                  </div>

                  {/* Jump to contact admission form button */}
                  <a
                    href="#admission-form"
                    className="block text-center bg-primary hover:bg-secondary-container hover:text-slate-950 text-white font-black text-xs uppercase tracking-[0.2em] py-4 rounded-full transition-all active:scale-95 shadow-md hover:shadow-lg duration-300"
                  >
                    Request Admission Counseling
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Main Multi-column content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Left Main Information Details Column */}
          <div className="lg:col-span-8 space-y-12">

            {/* 2. Course Syllabus Interactive PDF Viewer */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-border-subtle space-y-6 card-shadow animate-fade-in">
              <div className="border-b border-slate-100 pb-4">
                <h2 className="font-display font-black text-2xl text-primary flex items-center gap-2 tracking-tight">
                  <FileText className="w-6 h-6 text-secondary-container" />
                  Syllabus PDF Document Viewer
                </h2>
                <p className="font-sans text-xs text-slate-500 mt-1 font-semibold">Interact with the official digital curriculum document directly on your screen.</p>
              </div>

              {/* PDF Viewer Interface */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                {/* PDF Reader Toolbar */}
                <div className="bg-slate-800 text-slate-100 px-4 py-3 flex flex-wrap items-center justify-between gap-4 border-b border-slate-900">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="bg-secondary-container text-slate-950 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs shrink-0 shadow-xs">
                      PDF
                    </span>
                    <span className="font-mono text-xs text-slate-300 truncate tracking-wide">
                      {course.title.replace(/\s+/g, '_')}_Official_Syllabus.pdf
                    </span>
                  </div>

                  {/* Interactive Controls */}
                  <div className="flex items-center gap-6">
                    {/* Page Selector */}
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <button
                        onClick={() => setPdfPage(1)}
                        disabled={pdfPage === 1}
                        className="p-1 rounded-sm hover:bg-slate-700 disabled:opacity-40 text-slate-300 hover:text-white transition-all"
                        title="Previous Page"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-slate-300 select-none">
                        Page <span className="text-white font-bold">{pdfPage}</span> of 2
                      </span>
                      <button
                        onClick={() => setPdfPage(2)}
                        disabled={pdfPage === 2}
                        className="p-1 rounded-sm hover:bg-slate-700 disabled:opacity-40 text-slate-300 hover:text-white transition-all"
                        title="Next Page"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Zoom Level */}
                    <div className="hidden sm:flex items-center gap-2 font-mono text-xs">
                      <button
                        onClick={() => setPdfZoom(Math.max(80, pdfZoom - 10))}
                        disabled={pdfZoom <= 80}
                        className="p-1 rounded-sm hover:bg-slate-700 disabled:opacity-40 text-slate-300 transition-all"
                        title="Zoom Out"
                      >
                        <ZoomOut className="w-4 h-4" />
                      </button>
                      <span className="text-slate-300 w-12 text-center select-none">{pdfZoom}%</span>
                      <button
                        onClick={() => setPdfZoom(Math.min(130, pdfZoom + 10))}
                        disabled={pdfZoom >= 130}
                        className="p-1 rounded-sm hover:bg-slate-700 disabled:opacity-40 text-slate-300 transition-all"
                        title="Zoom In"
                      >
                        <ZoomIn className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* PDF Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        window.print();
                      }}
                      className="p-1.5 rounded-sm hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
                      title="Print Syllabus"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        alert(`Successfully downloaded direct PDF file: "${course.title.replace(/\s+/g, '_')}_Official_Syllabus.pdf" (2.4 MB)`);
                      }}
                      className="p-1.5 rounded-sm hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
                      title="Download Offline PDF Copy"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* PDF Canvas area */}
                <div className="bg-slate-100/80 p-4 sm:p-8 overflow-x-auto flex justify-center min-h-[450px]">
                  {/* Styled simulated Paper sheet */}
                  <div
                    className="bg-white border border-slate-200/80 shadow-md p-8 sm:p-12 font-sans select-none relative transition-all duration-300 flex flex-col justify-between"
                    style={{
                      width: '100%',
                      maxWidth: `${580 * (pdfZoom / 100)}px`,
                      minHeight: `${680 * (pdfZoom / 100)}px`,
                      fontSize: `${13 * (pdfZoom / 100)}px`
                    }}
                  >
                    {/* PDF Header Stamp */}
                    <div className="flex items-center justify-between border-b-2 border-primary/10 pb-4 mb-6">
                      <div className="text-left">
                        <span className="font-display font-black tracking-wider text-xs text-primary block">
                          PROFESSIONAL TRAINING SYLLABUS
                        </span>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mt-0.5">
                          Professional Certified Track
                        </span>
                      </div>
                      <div className="text-right font-mono text-[9px] text-slate-400">
                        DocRef: SYL-2026.01
                      </div>
                    </div>

                    {/* Page 1 Contents */}
                    {pdfPage === 1 && (
                      <div className="space-y-6 flex-1 text-left">
                        <div className="text-center space-y-2">
                          <span className="inline-block bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm border border-primary/10">
                            Academic Syllabus Guide
                          </span>
                          <h3 className="font-display font-black text-xl text-primary leading-tight uppercase tracking-tight">
                            {course.title}
                          </h3>
                        </div>

                        <div className="grid grid-cols-2 gap-4 border-y border-slate-100 py-3 text-xs font-mono">
                          <div className="text-left">
                            <span className="text-slate-400 block uppercase font-bold text-[9px]">Course Length</span>
                            <span className="text-primary font-bold">{course.duration}</span>
                          </div>
                          <div className="text-left">
                            <span className="text-slate-400 block uppercase font-bold text-[9px]">Certification</span>
                            <span className="text-primary font-bold">Verifiable Qualification</span>
                          </div>
                        </div>

                        <div className="space-y-3 text-left">
                          <h4 className="font-display font-bold text-sm text-primary uppercase tracking-wider border-b border-slate-100 pb-1">
                            1. Course Objective & Scope
                          </h4>
                          <p className="text-slate-600 leading-relaxed text-xs">
                            This comprehensive syllabus outlines the precise requirements to achieve absolute competence in this track. Designed from scratch, the program focuses strictly on industry standard pipelines, enabling candidates to deploy complete portfolios and execute complex deliverables on global marketplaces.
                          </p>
                        </div>

                        <div className="space-y-3 text-left">
                          <h4 className="font-display font-bold text-sm text-primary uppercase tracking-wider border-b border-slate-100 pb-1">
                            2. Candidate Success Metrics
                          </h4>
                          <div className="grid grid-cols-1 gap-2 text-slate-600 text-xs">
                            <div className="flex items-start gap-2">
                              <span className="text-secondary font-bold">✓</span>
                              <span>10+ Full Production commercial layouts and live platform apps.</span>
                            </div>
                            <div className="flex items-start gap-2">
                              <span className="text-secondary font-bold">✓</span>
                              <span>Complete freelancing preparation including custom mock marketplace tests.</span>
                            </div>
                            <div className="flex items-start gap-2">
                              <span className="text-secondary font-bold">✓</span>
                              <span>Direct integration with our active local software placement board.</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Page 2 Contents */}
                    {pdfPage === 2 && (
                      <div className="space-y-6 flex-1 text-left">
                        <div className="space-y-3">
                          <h4 className="font-display font-bold text-sm text-primary uppercase tracking-wider border-b border-slate-100 pb-1 text-center">
                            3. Detailed Week-by-Week Syllabus Outline
                          </h4>
                          <p className="text-slate-500 text-[11px] leading-relaxed italic text-center pb-2">
                            Academic breakdown with class modules, laboratory assignments, and practical reviews.
                          </p>

                          <div className="space-y-3 text-slate-700">
                            {course.syllabus.map((syllabusItem, idx) => (
                              <div key={idx} className="bg-slate-50 border border-slate-100 rounded-lg p-3 text-left">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="bg-primary text-white text-[9px] font-mono font-extrabold h-4 px-1.5 rounded-sm flex items-center justify-center shrink-0">
                                    MODULE {idx + 1}
                                  </span>
                                  <span className="font-display font-bold text-xs text-primary leading-tight">
                                    {syllabusItem}
                                  </span>
                                </div>
                                <p className="text-[10px] text-slate-500 pl-2 border-l border-primary/20 leading-relaxed">
                                  Covers conceptual foundations with intensive, hands-on lab projects and live mentor evaluation standards.
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* PDF Footer Stamp */}
                    <div className="border-t border-slate-100 pt-3 mt-6 flex items-center justify-between text-[9px] font-mono text-slate-400">
                      <div>
                        © {new Date().getFullYear()} Professional Syllabus. All rights reserved.
                      </div>
                      <div>
                        Page {pdfPage} of 2
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Tools and Technologies List */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-border-subtle space-y-6 card-shadow">
              <h2 className="font-display font-black text-2xl text-primary flex items-center gap-2 tracking-tight">
                <Laptop className="w-6 h-6 text-secondary-container" />
                Tools & Technologies You'll Master
              </h2>
              <p className="font-sans text-sm text-slate-500 leading-relaxed font-medium">
                No outdated techniques! Master professional tools used by leading global firms and software houses:
              </p>
              <div className="flex flex-wrap gap-3">
                {getToolsUsed(course.category).map((tool, idx) => (
                  <span
                    key={idx}
                    className="bg-white border border-slate-200 text-slate-700 text-xs font-bold px-4 py-2.5 rounded-lg shadow-2xs hover:border-primary/20 transition-all flex items-center gap-2"
                  >
                    <span className="h-2 w-2 rounded-full bg-secondary-container" />
                    {tool}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Admission Enrollment Form Column */}
          <div id="admission-form" className="lg:col-span-4 space-y-6">

            {/* Quick Counselor info card */}
            <div className="bg-primary text-white p-6 rounded-2xl card-shadow relative overflow-hidden">
              <div className="absolute inset-0 opacity-5 dot-pattern pointer-events-none" />
              <div className="space-y-3 relative z-10">
                <span className="text-[#fdbb14] font-sans text-[10px] font-black uppercase tracking-[0.25em] block">ADMISSION HOTLINE</span>
                <h3 className="font-display font-black text-lg text-white leading-tight">Need Free Career Guidance?</h3>
                <p className="font-sans text-xs text-white/85 leading-relaxed font-medium">
                  Confused about which track to select? Speak directly with our student counselor now.
                </p>
                <div className="pt-2">
                  <p className="font-mono text-base sm:text-lg font-black text-[#fdbb14]">+880 1234 567 890</p>
                </div>
              </div>
            </div>

            {/* Direct Admission WhatsApp Support Button */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-border-subtle space-y-6 card-shadow sticky top-24">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1 text-[10px] text-emerald-600 font-bold uppercase tracking-widest bg-emerald-50 px-2.5 py-1 rounded-sm border border-emerald-100">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
                  Instant Booking Support
                </div>
                <h3 className="font-display font-black text-lg text-primary tracking-tight">Reserve Your Seat</h3>
                <p className="font-sans text-xs text-slate-500 leading-relaxed font-semibold">
                  Connect with our admissions officer directly on WhatsApp to secure your slot, discuss discounts, class times, and complete your registration.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={`https://wa.me/8801234567890?text=${encodeURIComponent(`Hi! I am interested in enrolling for the "${course.title}" course. Please guide me with the seat reservation and admission process.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-xs uppercase tracking-wider py-4 rounded-full shadow-md hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2.5 text-center"
                >
                  <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
                  Contact on WhatsApp
                </a>
              </div>

              <div className="pt-2 flex items-center gap-2 justify-center text-[10px] text-emerald-600 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Professional Academic Counseling Protocol</span>
              </div>
            </div>

          </div>

        </div>
      </div>

    </motion.section>
  );
}
