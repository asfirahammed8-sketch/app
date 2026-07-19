<?php
/**
 * Hero Section Template Part - Perfect React conversion with identical classes, SVGs, and animations
 */
?>
<section id="hero-section" class="relative w-full min-h-screen flex flex-col justify-center overflow-hidden select-none pt-20">

    <!-- Immersive Particle Background -->
    <div class="absolute inset-0 z-0 select-none overflow-hidden pointer-events-none">
        <div class="absolute inset-0" style="background: radial-gradient(circle at top left, rgba(255, 255, 255, 0.18), transparent 28%), linear-gradient(135deg, #00184b 0%, #012d7a 45%, #0b2e73 100%);"></div>
        <div class="absolute inset-0" style="background: linear-gradient(90deg, rgba(255,255,255,0.08), transparent 50%, rgba(255,255,255,0.04));"></div>
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 15% 20%, rgba(255,255,255,0.16), transparent 24%), radial-gradient(circle at 80% 35%, rgba(255,255,255,0.08), transparent 18%);"></div>

        <!-- Drifting interactive glow blobs -->
        <div class="absolute rounded-full blur-3xl animate-float-drift bg-white/10 opacity-15" style="top: 8%; left: 6%; width: 18rem; height: 18rem;"></div>
        <div class="absolute rounded-full blur-3xl animate-float-drift bg-white/10 opacity-10" style="top: 12%; right: 4%; width: 14rem; height: 14rem; animation-delay: 0.8s;"></div>
        <div class="absolute rounded-full blur-3xl animate-float-drift bg-white/10 opacity-12" style="bottom: 12%; left: 10%; width: 20rem; height: 20rem; animation-delay: 1.4s;"></div>
        <div class="absolute rounded-full blur-3xl animate-float-drift bg-white/10 opacity-8" style="bottom: 18%; right: 8%; width: 16rem; height: 16rem; animation-delay: 0.4s;"></div>
    </div>

    <!-- Overlay Gradient for contrast -->
    <div class="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent pointer-events-none z-0"></div>

    <div class="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            <!-- LEFT COLUMN: Typographic Section -->
            <div class="flex flex-col gap-6 sm:gap-8 text-center lg:text-left">
                <!-- Top Micro Badge -->
                <div class="flex justify-center lg:justify-start">
                    <div class="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/15 rounded-full backdrop-blur-sm">
                        <svg class="w-3.5 h-3.5 text-[#fdbb14] animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
                        <span class="text-[11px] sm:text-xs font-bold text-slate-100 uppercase tracking-wider">Naogaon's #1 IT Training Academy</span>
                    </div>
                </div>

                <div class="space-y-4">
                    <h1 class="font-display font-black text-4xl sm:text-5xl lg:text-[2.85rem] xl:text-[3.5rem] text-white leading-[1.15] tracking-tight">
                        Start Your <span class="text-[#fdbb14] relative inline-block">Freelancing Career<svg class="absolute w-full left-0 text-[#fdbb14]/50" style="height: 6px; bottom: -4px" preserveAspectRatio="none" viewBox="0 0 100 10"><path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" stroke-width="3.5" /></svg></span> With Naogaon's Premier IT Institute
                    </h1>
                    <p class="text-base sm:text-lg text-slate-100 max-w-lg mx-auto lg:mx-0 leading-relaxed drop-shadow-sm font-medium">
                        <?php echo esc_html( get_theme_mod( 'dreamit_hero_subtitle', "Unlock high-demand tech skills and launch your global freelancing career. Learn directly from certified industry experts in Naogaon and start earning globally." ) ); ?>
                    </p>
                </div>

                <!-- Call to Action Controls -->
                <div class="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                    <button @click="setTab('courses')" class="inline-flex items-center gap-2 px-7 py-3.5 bg-[#fdbb14] hover:bg-[#e5a70f] text-slate-950 rounded-xl font-black text-sm shadow-[0_4px_24px_rgba(253,187,20,0.35)] cursor-pointer transition-all duration-200 active:scale-95">
                        Explore Courses
                        <svg class="w-5 h-5 transition-transform hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </button>
                    <button @click="setTab('contact', true)" class="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-white/30 rounded-xl font-bold text-sm cursor-pointer transition-colors active:scale-95 backdrop-blur-sm">
                        <svg class="w-4 h-4 text-[#fdbb14]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                        Contact Admissions
                    </button>
                </div>

                <!-- Trust Score Bar -->
                <div class="pt-6 border-t border-white/10">
                    <p class="text-[10px] sm:text-xs text-slate-300 mb-4 uppercase tracking-widest font-bold text-center lg:text-left">Trusted by professionals working on</p>
                    <div class="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6">
                        <div class="flex items-center gap-1.5 bg-black/35 px-3 py-1.5 rounded-lg border border-white/5 shadow-sm">
                            <span class="text-sm font-black tracking-tighter text-[#14A800]">upwork</span>
                            <span class="w-1.5 h-1.5 rounded-full bg-[#14A800]"></span>
                            <span class="text-[10px] font-bold text-slate-300">Top Rated</span>
                        </div>
                        <div class="flex items-center gap-1.5 bg-black/35 px-3 py-1.5 rounded-lg border border-white/5 shadow-sm">
                            <span class="text-sm font-black tracking-tighter text-[#1dbf73]">fiverr.</span>
                            <span class="w-1.5 h-1.5 rounded-full bg-[#1dbf73]"></span>
                            <span class="text-[10px] font-bold text-slate-300">Pro Academy</span>
                        </div>
                        <div class="hidden sm:block w-px h-6 bg-white/15"></div>
                        <div class="flex items-center gap-2 bg-white/5 px-3.5 py-1.5 rounded-xl border border-white/10 shadow-md">
                            <div class="flex -space-x-0.5 text-[#fdbb14]">
                                <?php for ($i = 0; $i < 5; $i++): ?>
                                    <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                <?php endfor; ?>
                            </div>
                            <div>
                                <p class="text-xs font-extrabold text-white leading-none">4.9/5 Stars</p>
                                <p class="text-[10px] text-slate-300 leading-none mt-0.5">(350+ Reviews)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- RIGHT COLUMN: Interactive Graphic Frame -->
            <div class="relative w-full max-w-[460px] sm:max-w-[520px] lg:max-w-none mx-auto group">
                <div class="absolute inset-0 bg-[#012d7a]/60 rounded-2xl translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 -z-10 border border-white/10 transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5"></div>
                <div class="absolute -inset-3 border border-[#fdbb14]/20 rounded-3xl opacity-25 -z-20 pointer-events-none"></div>

                <div class="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-slate-950 transition-shadow duration-300 group-hover:shadow-[0_20px_40px_rgba(253,187,20,0.25)]">
                    <img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbG-nTVLO703CxDpE6VFNXryqxLWLcaZ9PiE6KJxgROZOCqalMIBiplTlSs2m45rCbQZOnOJloxZrq0PaEfxiE1jFLM2uP1ujLZ7dIp1FMIUlz6NCQyWNAz-Xo7ZxLPQamDjUSWqxWM5zGhU3ULU6WgL8Hy8tYCTBtLVOuXBWbWue1BdARfl5KtU5CGdRUbv6ojV4Fccs821JG3FvGgSYzjVDN5lnjZozBfe7gRDs1vjKfp584yaVieiGPLatm2YQ6reeNWZ4wObsj" alt="Dream IT Studio Mentorship" loading="eager" decoding="async">
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none"></div>
                </div>

                <!-- Floating Badges -->
                <div class="absolute -top-4 -right-3 sm:-top-5 sm:-right-4 bg-white px-3.5 py-2 rounded-xl shadow-xl border border-slate-100 flex items-center gap-2 animate-float-drift z-10" style="animation-duration: 3.5s;">
                    <span class="relative flex h-2.5 w-2.5 shrink-0">
                        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <span class="text-[11px] font-black uppercase tracking-wider text-slate-800 whitespace-nowrap">Admissions Open</span>
                </div>

                <div class="absolute -bottom-4 -left-4 bg-slate-900/90 text-white px-4 py-2.5 rounded-xl shadow-xl border border-white/10 flex items-center gap-2.5 animate-float-drift z-10" style="animation-duration: 4.5s; animation-delay: 0.7s;">
                    <div class="p-1 bg-[#fdbb14] rounded-lg text-slate-950">
                        <svg class="w-4 h-4 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div class="text-left">
                        <p class="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none">TRAINING MODEL</p>
                        <p class="text-xs font-extrabold text-white leading-none mt-1">100% Practical Classes</p>
                    </div>
                </div>

                <div class="absolute top-1/2 -left-8 -translate-y-1/2 bg-slate-900/90 text-white px-4 py-2.5 rounded-xl shadow-xl border border-white/10 flex items-center gap-2.5 animate-float-drift z-10 hidden sm:flex" style="animation-duration: 5s; animation-delay: 1.2s;">
                    <div class="p-1 bg-emerald-500 rounded-lg text-white">
                        <svg class="w-4 h-4 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138z" /></svg>
                    </div>
                    <div class="text-left">
                        <p class="text-[10px] text-emerald-400 font-bold uppercase tracking-wider leading-none">CAREER SUPPORT</p>
                        <p class="text-xs font-extrabold text-white leading-none mt-1">Job Placement Help</p>
                    </div>
                </div>
            </div>

        </div>
    </div>
</section>
