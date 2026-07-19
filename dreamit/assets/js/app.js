document.addEventListener('alpine:init', () => {
    Alpine.data('dreamitApp', () => ({
        // App Navigation State
        activeTab: 'home',
        isScrolled: false,
        isMobileMenuOpen: false,

        // Static or customizable lists mapped from React data
        tabs: [
            { id: 'home',    label: 'Home',    icon: '<svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>' },
            { id: 'courses', label: 'Courses', icon: '<svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>' },
            { id: 'events',  label: 'Events',  icon: '<svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>' },
            { id: 'about',   label: 'About',   icon: '<svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>' },
            { id: 'contact', label: 'Contact', icon: '<svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>' }
        ],

        // ── Courses States ──
        coursesData: [], // Hydrated on init via localized dynamic server endpoints
        selectedCourse: null,
        selectedCourseCategory: 'all',
        courseSearch: '',
        coursesPerPage: 6,
        courseCarouselIndex: 0,
        carouselCardsToShow: 3,

        // Syllabus PDF states
        pdfPage: 1,
        pdfZoom: 100,

        // ── Events States ──
        eventsData: [],
        selectedEventCategory: 'all',
        eventSearch: '',
        eventsPerPage: 6,
        activeEventDetail: null,
        sharingEventSpotlight: null,
        copiedShareMessage: false,

        // ── Discount Slider popup countdown clock timer ──
        isDiscountVisible: true,
        countdownHours: 4,
        countdownMinutes: 59,
        countdownSeconds: 11,

        // Admissions options
        contactPhone: '+880 1234 567 890',

        // ── Initialization Routine ──
        init() {
            // Scroll spy tracking
            window.addEventListener('scroll', () => {
                this.isScrolled = window.scrollY > 20;

                // Handle Scroll spy to trigger tabs highlight
                if (this.activeTab === 'home' || this.activeTab === 'about' || this.activeTab === 'contact') {
                    const aboutEl = document.getElementById('about-us');
                    const contactEl = document.getElementById('contact-us');
                    const viewportHeight = window.innerHeight;

                    if (contactEl) {
                        const rect = contactEl.getBoundingClientRect();
                        if (rect.top <= viewportHeight * 0.6) {
                            this.activeTab = 'contact';
                            return;
                        }
                    }
                    if (aboutEl) {
                        const rect = aboutEl.getBoundingClientRect();
                        if (rect.top <= viewportHeight * 0.55) {
                            this.activeTab = 'about';
                            return;
                        }
                    }
                    this.activeTab = 'home';
                }
            });

            // Handle responsive carousel cards count
            this.recalcCards();
            window.addEventListener('resize', () => this.recalcCards());

            // Load Courses and Events via localized WP JSON endpoints
            if (window.dreamitThemeSettings) {
                this.coursesData = window.dreamitThemeSettings.courses;
                this.eventsData = window.dreamitThemeSettings.events;
                this.contactPhone = window.dreamitThemeSettings.phone;
            }

            // Fire ticking countdown timer for 50% discount slider
            setInterval(() => {
                if (this.countdownSeconds > 0) {
                    this.countdownSeconds--;
                } else {
                    this.countdownSeconds = 59;
                    if (this.countdownMinutes > 0) {
                        this.countdownMinutes--;
                    } else {
                        this.countdownMinutes = 59;
                        if (this.countdownHours > 0) {
                            this.countdownHours--;
                        }
                    }
                }
            }, 1000);

            // Handle direct deep link query search variables (e.g. ?event=ai-workshop)
            const urlParams = new URLSearchParams(window.location.search);
            const eventQuery = urlParams.get('event');
            if (eventQuery) {
                const found = this.eventsData.find(e => e.id === eventQuery);
                if (found) {
                    this.setTab('events');
                    this.openEventDetail(found);
                }
            }
        },

        // Helper to format ticking timer values
        get formattedCountdown() {
            const h = String(this.countdownHours).padStart(2, '0');
            const m = String(this.countdownMinutes).padStart(2, '0');
            const s = String(this.countdownSeconds).padStart(2, '0');
            return `${h}:${m}:${s}`;
        },

        // Navigate tab switcher safely
        setTab(tabId, smooth = false) {
            this.activeTab = tabId;
            this.selectedCourse = null;

            if (tabId === 'home') {
                window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
            } else if (tabId === 'about') {
                setTimeout(() => {
                    const el = document.getElementById('about-us');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            } else if (tabId === 'contact') {
                setTimeout(() => {
                    const el = document.getElementById('contact-us');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            } else {
                window.scrollTo({ top: 0, behavior: 'auto' });
            }
        },

        // ── Catalog filter actions ──
        get filteredCourses() {
            return this.coursesData.filter(course => {
                const matchesSearch = !this.courseSearch ||
                    course.title.toLowerCase().includes(this.courseSearch.toLowerCase()) ||
                    course.description.toLowerCase().includes(this.courseSearch.toLowerCase());
                const matchesCategory = this.selectedCourseCategory === 'all' ||
                    course.category === this.selectedCourseCategory;
                return matchesSearch && matchesCategory;
            });
        },

        get courseCategories() {
            return [...new Set(this.coursesData.map(c => c.category))];
        },

        get paginatedCourses() {
            return this.filteredCourses.slice(0, this.coursesPerPage);
        },

        selectCourse(course) {
            this.selectedCourse = course;
            this.activeTab = 'courses';
            this.pdfPage = 1;
            this.pdfZoom = 100;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        },

        closeCourseDetail() {
            this.selectedCourse = null;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        },

        // ── Courses Carousel Navigation ──
        get carouselTransform() {
            const widthPct = 100 / this.carouselCardsToShow;
            return `translateX(-${this.courseCarouselIndex * widthPct}%)`;
        },

        prevCourseCarousel() {
            if (this.courseCarouselIndex > 0) {
                this.courseCarouselIndex--;
            } else {
                // Loop wrap back
                this.courseCarouselIndex = Math.max(0, this.coursesData.length - this.carouselCardsToShow);
            }
        },

        nextCourseCarousel() {
            if (this.courseCarouselIndex < (this.coursesData.length - this.carouselCardsToShow)) {
                this.courseCarouselIndex++;
            } else {
                this.courseCarouselIndex = 0;
            }
        },

        recalcCards() {
            if (window.innerWidth < 640) this.carouselCardsToShow = 1;
            else if (window.innerWidth < 1024) this.carouselCardsToShow = 2;
            else this.carouselCardsToShow = 3;
        },

        enrollDiscountedCourse() {
            // Find Web Dev or graphic course
            const target = this.coursesData.find(c => c.category === 'Web Development' || c.id);
            if (target) {
                this.selectCourse(target);
            } else {
                this.setTab('courses');
            }
        },

        openWhatsAppRegistration() {
            const text = `Hi Dream IT! I am interested in enrolling for the "${this.selectedCourse?.title}" course. Please guide me with seat booking and counseling.`;
            const url = `https://wa.me/8801234567890?text=${encodeURIComponent(text)}`;
            window.open(url, '_blank');
        },

        // ── Events Actions ──
        get filteredEvents() {
            return this.eventsData.filter(event => {
                const matchesSearch = !this.eventSearch ||
                    event.title.toLowerCase().includes(this.eventSearch.toLowerCase()) ||
                    event.summary.toLowerCase().includes(this.eventSearch.toLowerCase()) ||
                    event.location.toLowerCase().includes(this.eventSearch.toLowerCase());
                const matchesCategory = this.selectedEventCategory === 'all' ||
                    event.category.toLowerCase() === this.selectedEventCategory.toLowerCase();
                return matchesSearch && matchesCategory;
            });
        },

        get eventCategories() {
            return [...new Set(this.eventsData.map(e => e.category))];
        },

        get paginatedEvents() {
            return this.filteredEvents.slice(0, this.eventsPerPage);
        },

        openEventDetail(event) {
            this.activeEventDetail = event;
        },

        shareEventSpotlight(event) {
            this.sharingEventSpotlight = event;
            this.copiedShareMessage = false;
        },

        copyShareMessage() {
            const shareText = `🌟 Check out this incredible event at Dream IT Academy Naogaon: "${this.sharingEventSpotlight?.title}" on ${this.sharingEventSpotlight?.date}!\nView beautiful photo galleries and highlights here:\n${window.location.origin}?event=${this.sharingEventSpotlight?.id}`;
            navigator.clipboard.writeText(shareText).then(() => {
                this.copiedShareMessage = true;
                setTimeout(() => this.copiedShareMessage = false, 2000);
            });
        }
    }));
});
