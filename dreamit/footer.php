<?php
/**
 * Dream IT Footer Template
 */
?>
    </main>

    <!-- Footer Section -->
    <footer class="bg-[#002068] text-white pt-16 sm:pt-20 pb-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden mt-auto border-t border-white/10">
        <div class="absolute inset-0 z-0 pointer-events-none opacity-5 dot-pattern"></div>
        <div class="max-w-7xl mx-auto relative z-10">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12 pb-12 border-b border-white/10">
                <!-- Col 1: Brand info -->
                <div class="space-y-5">
                    <div @click="setTab('home', true)" class="flex items-center cursor-pointer group w-fit">
                        <?php
                        $custom_logo_id = get_theme_mod( 'custom_logo' );
                        $logo = wp_get_attachment_image_src( $custom_logo_id , 'full' );
                        if ( has_custom_logo() ) {
                            echo '<img src="' . esc_url( $logo[0] ) . '" alt="' . esc_attr( get_bloginfo( 'name' ) ) . '" class="h-14 w-auto object-contain bg-white rounded-lg p-1.5 transition-transform duration-300 group-hover:scale-105">';
                        } else {
                            echo '<img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwwh5bACHkeLKjavFbg1ow4gp0w9jo8AiUIW3B2SIhcJYlPHLO378ArVNJgpej5zAbDUS5b9Ak2NZxl17v5Tr1ujB4O1j6U6Q1XkUmejqxjGYglyqmUMiV_OKMbPazj36Jvu6rsdGGvRMK_74-vbJxvKxqKqzcJiygN1WmX09UxPCFvuKQwqlkLDNlRuGH2rcMSnPks9P5mooGPkAnm_7kroYRtHL1yDhcA8EzQ6ux0bgzvLwbqqSwE_OUGpAh-m3oEU1SFvm1Pc9x" alt="Dream IT Logo" class="h-14 w-auto object-contain bg-white rounded-lg p-1.5 transition-transform duration-300 group-hover:scale-105">';
                        }
                        ?>
                    </div>
                    <p class="font-sans text-sm text-white/70 leading-relaxed">
                        <?php echo esc_html( get_theme_mod( 'dreamit_footer_text', 'Empowering the next generation of IT professionals and freelancers with industry-leading practical courses and globally recognized career certifications.' ) ); ?>
                    </p>
                    <!-- Social Links -->
                    <div class="flex items-center gap-3 pt-1">
                        <a href="<?php echo esc_url( get_theme_mod( 'dreamit_facebook_url', 'https://facebook.com' ) ); ?>" target="_blank" rel="noreferrer" class="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white/80 hover:text-[#fdbb14] hover:bg-[#fdbb14]/10 hover:border-[#fdbb14]/20 transition-all duration-200">
                            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
                        </a>
                        <a href="<?php echo esc_url( get_theme_mod( 'dreamit_youtube_url', 'https://youtube.com' ) ); ?>" target="_blank" rel="noreferrer" class="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white/80 hover:text-[#fdbb14] hover:bg-[#fdbb14]/10 hover:border-[#fdbb14]/20 transition-all duration-200">
                            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.522 3.54 12 3.54 12 3.54s-7.522 0-9.388.515A3.003 3.003 0 0 0 .502 6.163C0 8.03 0 12 0 12s0 3.97.502 5.837a3.003 3.003 0 0 0 2.11 2.108c1.866.515 9.388.515 9.388.515s7.522 0 9.388-.515a3.003 3.003 0 0 0 2.11-2.108C24 15.97 24 12 24 12s0-3.97-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                        </a>
                        <a href="<?php echo esc_url( get_theme_mod( 'dreamit_linkedin_url', 'https://linkedin.com' ) ); ?>" target="_blank" rel="noreferrer" class="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white/80 hover:text-[#fdbb14] hover:bg-[#fdbb14]/10 hover:border-[#fdbb14]/20 transition-all duration-200">
                            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                        </a>
                    </div>
                </div>

                <!-- Col 2: Quick Links -->
                <div class="space-y-5">
                    <h4 class="font-display font-bold text-xs uppercase tracking-widest text-white/90 border-l-2 border-[#fdbb14] pl-3">
                        Quick Navigation
                    </h4>
                    <ul class="space-y-3 font-sans text-sm text-white/70">
                        <li>
                            <button @click="setTab('home', true)" class="flex items-center gap-2 group cursor-pointer text-left hover:text-white transition-colors duration-200">
                                <svg class="w-3.5 h-3.5 text-white/30 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#fdbb14] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                                <span>Home</span>
                            </button>
                        </li>
                        <li>
                            <button @click="setTab('about', true)" class="flex items-center gap-2 group cursor-pointer text-left hover:text-white transition-colors duration-200">
                                <svg class="w-3.5 h-3.5 text-white/30 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#fdbb14] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                                <span>About Us</span>
                            </button>
                        </li>
                        <li>
                            <button @click="setTab('courses')" class="flex items-center gap-2 group cursor-pointer text-left hover:text-white transition-colors duration-200">
                                <svg class="w-3.5 h-3.5 text-white/30 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#fdbb14] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                                <span>Our Courses</span>
                            </button>
                        </li>
                        <li>
                            <button @click="setTab('events')" class="flex items-center gap-2 group cursor-pointer text-left hover:text-white transition-colors duration-200">
                                <svg class="w-3.5 h-3.5 text-white/30 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#fdbb14] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                                <span>Events & Workshops</span>
                            </button>
                        </li>
                        <li>
                            <button @click="setTab('contact', true)" class="flex items-center gap-2 group cursor-pointer text-left hover:text-white transition-colors duration-200">
                                <svg class="w-3.5 h-3.5 text-white/30 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#fdbb14] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                                <span>Contact Us</span>
                            </button>
                        </li>
                    </ul>
                </div>

                <!-- Col 3: Contact details -->
                <div class="space-y-5 sm:col-span-2 lg:col-span-1">
                    <h4 class="font-display font-bold text-xs uppercase tracking-widest text-white/90 border-l-2 border-[#fdbb14] pl-3">
                        Contact Admissions
                    </h4>
                    <ul class="space-y-4 font-sans text-sm text-white/70">
                        <li class="flex items-start gap-3 group">
                            <div class="p-2 rounded-xl bg-white/10 border border-white/10 text-white/80 group-hover:text-[#fdbb14] group-hover:border-[#fdbb14]/20 transition-all duration-200 mt-0.5 shrink-0">
                                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            </div>
                            <div>
                                <span class="text-[10px] uppercase font-bold tracking-wider text-white/50 block mb-0.5">Campus Address</span>
                                <span class="text-white"><?php echo esc_html( get_theme_mod( 'dreamit_address', '123 Training Hub, Tech City, BD' ) ); ?></span>
                            </div>
                        </li>
                        <li class="flex items-start gap-3 group">
                            <div class="p-2 rounded-xl bg-white/10 border border-white/10 text-white/80 group-hover:text-[#fdbb14] group-hover:border-[#fdbb14]/20 transition-all duration-200 mt-0.5 shrink-0">
                                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            </div>
                            <div>
                                <span class="text-[10px] uppercase font-bold tracking-wider text-white/50 block mb-0.5">Phone Support</span>
                                <span class="text-white"><?php echo esc_html( get_theme_mod( 'dreamit_phone', '+880 1234 567 890' ) ); ?></span>
                            </div>
                        </li>
                        <li class="flex items-start gap-3 group">
                            <div class="p-2 rounded-xl bg-white/10 border border-white/10 text-white/80 group-hover:text-[#fdbb14] group-hover:border-[#fdbb14]/20 transition-all duration-200 mt-0.5 shrink-0">
                                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            </div>
                            <div>
                                <span class="text-[10px] uppercase font-bold tracking-wider text-white/50 block mb-0.5">Email Admissions</span>
                                <span class="text-white"><?php echo esc_html( get_theme_mod( 'dreamit_email', 'info@dreamit.com' ) ); ?></span>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>

            <!-- Bottom bar -->
            <div class="mt-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-white/40 text-xs font-sans">
                <div class="text-center sm:text-left space-y-1">
                    <p>© <?php echo date('Y'); ?> <?php bloginfo( 'name' ); ?>. All rights reserved.</p>
                    <p>An ISO 9001:2015 Certified Educational Institute</p>
                </div>
                <div class="flex flex-wrap justify-center gap-x-5 gap-y-2">
                    <a href="#" class="hover:text-white transition-colors duration-200">Privacy Policy</a>
                    <a href="#" class="hover:text-white transition-colors duration-200">Terms of Service</a>
                    <a href="#" class="hover:text-white transition-colors duration-200">Cookies</a>
                </div>
            </div>
        </div>
    </footer>
</div><!-- #page -->

<!-- Interactive Floating Discount Popup Toast -->
<div
    x-show="isDiscountVisible"
    x-transition:enter="transition ease-out duration-300"
    x-transition:enter-start="opacity-0 translate-y-4 scale-95"
    x-transition:enter-end="opacity-100 translate-y-0 scale-100"
    x-transition:leave="transition ease-in duration-200"
    x-transition:leave-start="opacity-100 translate-y-0 scale-100"
    x-transition:leave-end="opacity-0 translate-y-4 scale-95"
    class="fixed bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 w-auto sm:w-[360px] max-w-[calc(100%-2rem)] sm:max-w-sm z-[9999] bg-[#002068] text-white rounded-2xl shadow-2xl p-5 sm:p-6 border border-white/10 max-h-[90vh] overflow-y-auto"
    style="display: none;"
>
    <button
        @click="isDiscountVisible = false"
        class="absolute top-4 right-4 text-white/70 hover:text-white transition-colors cursor-pointer"
        aria-label="Close"
    >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
    </button>
    <div class="space-y-4">
        <div class="flex items-center gap-2">
            <span class="bg-[#fdbb14] text-slate-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-sm flex items-center gap-1">
                <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                Limited Offer
            </span>
        </div>
        <div class="space-y-1">
            <span class="text-[10px] font-black text-[#fdbb14] tracking-wider uppercase">Featured Special Offer</span>
            <h4 class="font-display font-black text-base sm:text-lg text-white leading-tight">
                Special 50% Discount on Full Stack Web Development!
            </h4>
            <p class="text-white/85 font-mono text-xs sm:text-sm font-bold pt-1">
                Offer Ends In:
                <span class="text-[#fdbb14]" x-text="formattedCountdown">04:59:11</span>
            </p>
        </div>
        <button
            @click="enrollDiscountedCourse();"
            class="w-full bg-[#fdbb14] hover:bg-[#e5a70f] text-slate-950 font-sans font-black text-xs uppercase tracking-widest py-3 rounded-lg transition-all active:scale-95 cursor-pointer"
        >
            Enroll Now
        </button>
    </div>
</div>

<?php wp_footer(); ?>
</body>
</html>
