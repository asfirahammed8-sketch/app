import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Partners from './components/Partners';
import HomeCoursesCarousel from './components/HomeCoursesCarousel';
import AboutUs from './components/AboutUs';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import CourseCatalog from './components/CourseCatalog';
import DiscountSlider from './components/DiscountSlider';
import CourseDetailPage from './components/CourseDetailPage';
import EventsPage from './components/EventsPage';
import Contact from './components/Contact';
import { Enrollment, Course } from './types';
import { COURSES } from './data/courses';
import { Sparkles, CheckCircle2, ChevronRight, MapPin, Phone, Mail, Facebook, Youtube, Linkedin, ArrowUp } from 'lucide-react';
import { getOptimizedImageUrl } from './utils/imageOptimizer';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'courses' | 'events' | 'contact'>('home');
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [showNotification, setShowNotification] = useState<string | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const isProgrammaticScroll = useRef(false);

  // Initialize and load state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('dreamit_enrollments');
    if (saved) {
      try {
        setEnrollments(JSON.parse(saved));
      } catch (err) {
        console.error('Error parsing student enrollments', err);
      }
    } else {
      // Set a default mock enrollment so the dashboard doesn't look completely empty on first visit!
      const defaultEnrollment: Enrollment[] = [
        {
          courseId: '1', // Professional Graphics Design
          enrolledAt: new Date().toISOString(),
          progress: 40,
          status: 'active'
        }
      ];
      setEnrollments(defaultEnrollment);
      localStorage.setItem('dreamit_enrollments', JSON.stringify(defaultEnrollment));
    }
  }, []);

  const handleEnroll = (courseId: string) => {
    if (enrollments.some((item) => item.courseId === courseId)) return;

    const newEnrollment: Enrollment = {
      courseId,
      enrolledAt: new Date().toISOString(),
      progress: 0,
      status: 'active'
    };

    const updated = [...enrollments, newEnrollment];
    setEnrollments(updated);
    localStorage.setItem('dreamit_enrollments', JSON.stringify(updated));

    // Show a success toast notice!
    setShowNotification('Congratulations! You have successfully enrolled in the course. Our admissions team will get in touch with you shortly!');
    setTimeout(() => setShowNotification(null), 5000);
  };

  const handleNavigateToCourses = () => {
    isProgrammaticScroll.current = true;
    window.scrollTo({ top: 0, behavior: 'auto' });
    setActiveTab('courses');
    setSelectedCourse(null);
    setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 500);
  };

  const handleSelectCourse = (course: Course) => {
    isProgrammaticScroll.current = true;
    window.scrollTo({ top: 0, behavior: 'auto' });
    setSelectedCourse(course);
    setActiveTab('courses');
    setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 500);
  };

  const handleNavigateToAbout = () => {
    isProgrammaticScroll.current = true;
    const isAlreadyOnHomeAboutOrContact = activeTab === 'home' || activeTab === 'about' || activeTab === 'contact';

    setActiveTab('about');
    setSelectedCourse(null);

    if (isAlreadyOnHomeAboutOrContact) {
      setTimeout(() => {
        const el = document.getElementById('about-us');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        setTimeout(() => {
          isProgrammaticScroll.current = false;
        }, 800);
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setTimeout(() => {
        const el = document.getElementById('about-us');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        setTimeout(() => {
          isProgrammaticScroll.current = false;
        }, 1000);
      }, 450); // Wait for page transition fade-in to settle
    }
  };

  const handleNavigateToContact = () => {
    isProgrammaticScroll.current = true;
    const isAlreadyOnHomeAboutOrContact = activeTab === 'home' || activeTab === 'about' || activeTab === 'contact';

    setActiveTab('contact');
    setSelectedCourse(null);

    if (isAlreadyOnHomeAboutOrContact) {
      setTimeout(() => {
        const el = document.getElementById('contact-us');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        setTimeout(() => {
          isProgrammaticScroll.current = false;
        }, 800);
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setTimeout(() => {
        const el = document.getElementById('contact-us');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        setTimeout(() => {
          isProgrammaticScroll.current = false;
        }, 1000);
      }, 450); // Wait for page transition fade-in to settle
    }
  };

  const handleNavigateToEvents = () => {
    isProgrammaticScroll.current = true;
    window.scrollTo({ top: 0, behavior: 'auto' });
    setActiveTab('events');
    setSelectedCourse(null);
    setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 500);
  };

  const handleNavigateToHome = () => {
    isProgrammaticScroll.current = true;
    const isAlreadyOnHomeAboutOrContact = activeTab === 'home' || activeTab === 'about' || activeTab === 'contact';

    setActiveTab('home');
    setSelectedCourse(null);

    if (isAlreadyOnHomeAboutOrContact) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 800);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 500);
    }
  };

  // Scroll spy to dynamically highlight active nav tabs (Home vs About vs Contact)
  useEffect(() => {
    if (activeTab !== 'home' && activeTab !== 'about' && activeTab !== 'contact') return;

    const handleScroll = () => {
      if (isProgrammaticScroll.current) return;

      const aboutEl = document.getElementById('about-us');
      const contactEl = document.getElementById('contact-us');

      const viewportHeight = window.innerHeight;

      if (contactEl) {
        const contactRect = contactEl.getBoundingClientRect();
        if (contactRect.top <= viewportHeight * 0.6) {
          if (activeTab !== 'contact') setActiveTab('contact');
          return;
        }
      }

      if (aboutEl) {
        const aboutRect = aboutEl.getBoundingClientRect();
        const visibleHeight = Math.max(
          0,
          Math.min(aboutRect.bottom, viewportHeight) - Math.max(aboutRect.top, 0)
        );
        const aboutHeight = aboutRect.height || 1;
        const visibilityRatio = visibleHeight / Math.min(viewportHeight, aboutHeight);
        const isAboutActive = aboutRect.top <= viewportHeight * 0.55 && visibilityRatio > 0.35;

        if (isAboutActive) {
          if (activeTab !== 'about') setActiveTab('about');
          return;
        }
      }

      if (activeTab !== 'home') {
        setActiveTab('home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeTab]);

  return (
    <div className="relative min-h-screen bg-background font-sans antialiased text-on-surface">

      {/* Main Layout Wrapper */}
      <div className="min-h-screen flex flex-col justify-between">
        {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (tab === 'about') {
            handleNavigateToAbout();
          } else if (tab === 'home') {
            handleNavigateToHome();
          } else if (tab === 'courses') {
            handleNavigateToCourses();
          } else if (tab === 'events') {
            handleNavigateToEvents();
          } else if (tab === 'contact') {
            handleNavigateToContact();
          }
        }}
        enrollments={enrollments}
      />

      {/* Main Container Views */}
      <main className="flex-1 pb-16 md:pb-0 overflow-hidden">
        <AnimatePresence mode="wait">
          {(activeTab === 'home' || activeTab === 'about' || activeTab === 'contact') && (
            <motion.div
              key="home-about-contact-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            >
              <Hero
                onExploreCourses={handleNavigateToCourses}
                onContactAdmissions={handleNavigateToContact}
              />
              <Partners />
              <HomeCoursesCarousel
                onSelectCourse={handleSelectCourse}
                onBrowseAll={handleNavigateToCourses}
              />
              <Gallery onViewAllEvents={handleNavigateToEvents} />
              <WhyChooseUs />
              <AboutUs />
              <Contact />
            </motion.div>
          )}

          {activeTab === 'events' && (
            <motion.div
              key="events-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            >
              <EventsPage />
            </motion.div>
          )}

          {activeTab === 'courses' && (
            <motion.div
              key="courses-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            >
              <AnimatePresence mode="wait">
                {selectedCourse ? (
                  <motion.div
                    key={`detail-${selectedCourse.id}`}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -22 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <CourseDetailPage
                      course={selectedCourse}
                      onBack={() => {
                        setSelectedCourse(null);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="catalog"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <CourseCatalog
                      onSelectCourse={(course) => {
                        setSelectedCourse(course);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white pt-16 sm:pt-20 pb-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden mt-auto border-t border-white/10">
        {/* Abstract pattern */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-5 dot-pattern" />

        <div className="max-w-7xl mx-auto relative z-10">

          {/* Main columns grid — 1 col mobile, 2 col tablet, 3 col desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12 pb-12 border-b border-white/10">

            {/* Col 1: Brand */}
            <div className="space-y-5">
              <div
                onClick={handleNavigateToHome}
                className="flex items-center cursor-pointer group w-fit"
              >
                <img
                  alt="Dream IT Logo"
                  className="h-14 w-auto object-contain bg-white rounded-lg p-1.5 transition-transform duration-300 group-hover:scale-105"
                  src={getOptimizedImageUrl("https://lh3.googleusercontent.com/aida-public/AB6AXuCwwh5bACHkeLKjavFbg1ow4gp0w9jo8AiUIW3B2SIhcJYlPHLO378ArVNJgpej5zAbDUS5b9Ak2NZxl17v5Tr1ujB4O1j6U6Q1XkUmejqxjGYglyqmUMiV_OKMbPazj36Jvu6rsdGGvRMK_74-vbJxvKxqKqzcJiygN1WmX09UxPCFvuKQwqlkLDNlRuGH2rcMSnPks9P5mooGPkAnm_7kroYRtHL1yDhcA8EzQ6ux0bgzvLwbqqSwE_OUGpAh-m3oEU1SFvm1Pc9x", { width: 150 })}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="font-sans text-sm text-white/70 leading-relaxed">
                Empowering the next generation of IT professionals and freelancers with industry-leading practical courses and globally recognized career certifications.
              </p>
              <div className="flex items-center gap-3 pt-1">
                {[
                  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
                  { icon: Youtube,  href: "https://youtube.com",  label: "YouTube"  },
                  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white/80 hover:text-[#fdbb14] hover:bg-[#fdbb14]/10 hover:border-[#fdbb14]/20 transition-all duration-200"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div className="space-y-5">
              <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white/90 border-l-2 border-[#fdbb14] pl-3">
                Quick Navigation
              </h4>
              <ul className="space-y-3 font-sans text-sm text-white/70">
                {[
                  { label: "Home",               action: handleNavigateToHome    },
                  { label: "About Us",            action: handleNavigateToAbout   },
                  { label: "Our Courses",         action: handleNavigateToCourses },
                  { label: "Events & Workshops",  action: handleNavigateToEvents  },
                  { label: "Contact Us",          action: handleNavigateToContact },
                ].map((item, idx) => (
                  <li key={idx}>
                    <button
                      onClick={item.action}
                      className="flex items-center gap-2 group cursor-pointer text-left hover:text-white transition-colors duration-200"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-white/30 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#fdbb14] shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Contact — spans full width on sm to avoid orphan, normal on lg */}
            <div className="space-y-5 sm:col-span-2 lg:col-span-1">
              <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white/90 border-l-2 border-[#fdbb14] pl-3">
                Contact Admissions
              </h4>
              <ul className="space-y-4 font-sans text-sm text-white/70">
                <li className="flex items-start gap-3 group">
                  <div className="p-2 rounded-xl bg-white/10 border border-white/10 text-white/80 group-hover:text-[#fdbb14] group-hover:border-[#fdbb14]/20 transition-all duration-200 mt-0.5 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-white/50 block mb-0.5">Campus Address</span>
                    <span className="text-white">123 Training Hub, Tech City, BD</span>
                  </div>
                </li>
                <li className="flex items-start gap-3 group">
                  <div className="p-2 rounded-xl bg-white/10 border border-white/10 text-white/80 group-hover:text-[#fdbb14] group-hover:border-[#fdbb14]/20 transition-all duration-200 mt-0.5 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-white/50 block mb-0.5">Phone Support</span>
                    <span className="text-white">+880 1234 567 890</span>
                  </div>
                </li>
                <li className="flex items-start gap-3 group">
                  <div className="p-2 rounded-xl bg-white/10 border border-white/10 text-white/80 group-hover:text-[#fdbb14] group-hover:border-[#fdbb14]/20 transition-all duration-200 mt-0.5 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-white/50 block mb-0.5">Email Admissions</span>
                    <span className="text-white">info@dreamit.com</span>
                  </div>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom bar */}
          <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-white/40 text-xs font-sans">
            <div className="text-center sm:text-left space-y-1">
              <p>© {new Date().getFullYear()} Dream IT Computer Academy. All rights reserved.</p>
              <p>An ISO 9001:2015 Certified Educational Institute</p>
            </div>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Cookies</a>
            </div>
          </div>

        </div>
      </footer>
      </div>

      {/* Dynamic Success Notice Toast */}
      {showNotification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-primary border-2 border-secondary-container text-white px-6 py-4 rounded-xl shadow-2xl z-[150] flex items-center gap-3 max-w-lg w-[calc(100%-2rem)] animate-scale-up">
          <CheckCircle2 className="w-8 h-8 text-secondary-container shrink-0" />
          <div>
            <p className="font-display font-bold text-sm text-white">Enrollment Registered!</p>
            <p className="text-xs text-white/80 leading-tight mt-0.5">{showNotification}</p>
          </div>
        </div>
      )}

      {/* Interactive Sticky Discount Slider popup */}
      <DiscountSlider
        onEnrollNow={() => {
          const course = COURSES.find(c => c.id === '2');
          if (course) {
            handleSelectCourse(course);
          } else {
            handleNavigateToCourses();
          }
        }}
      />

    </div>
  );
}
