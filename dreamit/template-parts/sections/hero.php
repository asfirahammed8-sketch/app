<?php
/**
 * Hero Section Template Part
 */
?>
<section id="hero-section" class="relative w-full min-h-screen flex flex-col justify-center overflow-hidden select-none pt-20">
    <!-- Particles floating backdrop -->
    <div class="absolute inset-0 z-0 select-none overflow-hidden pointer-events-none">
        <div class="absolute inset-0 bg-gradient-to-br from-[#00184b] via-[#002068] to-[#0b2e73]"></div>
        <div class="absolute inset-0 dot-pattern opacity-40"></div>
        <div class="absolute rounded-full blur-3xl animate-float-drift bg-white/10 opacity-15" style="top: 8%; left: 6%; width: 18rem; height: 18rem;"></div>
        <div class="absolute rounded-full blur-3xl animate-float-drift bg-white/10 opacity-10" style="bottom: 12%; right: 10%; width: 20rem; height: 20rem;"></div>
    </div>

    <!-- Overlay Gradient -->
    <div class="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent pointer-events-none z-0"></div>

    <div class="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            <!-- Left content -->
            <div class="flex flex-col gap-6 sm:gap-8 text-center lg:text-left">
                <div class="flex justify-center lg:justify-start">
                    <div class="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/15 rounded-full backdrop-blur-sm">
                        <svg class="w-3.5 h-3.5 text-[#fdbb14] animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
                        <span class="text-[11px] sm:text-xs font-bold text-slate-100 uppercase tracking-wider">Naogaon's #1 IT Training Academy</span>
                    </div>
                </div>

                <div class="space-y-4">
                    <h1 class="font-display font-black text-4xl sm:text-5xl lg:text-[2.85rem] xl:text-[3.5rem] text-white leading-[1.15] tracking-tight">
                        Start Your <span class="text-[#fdbb14] relative inline-block">Freelancing Career<span class="absolute bottom-1 left-0 w-full h-[6px] bg-[#fdbb14]/20 rounded-full"></span></span> With Naogaon's Premier IT Institute
                    </h1>
                    <p class="text-base sm:text-lg text-slate-100 max-w-lg mx-auto lg:mx-0 leading-relaxed drop-shadow-sm font-medium">
                        <?php echo esc_html( get_theme_mod( 'dreamit_hero_subtitle', "Unlock high-demand tech skills and launch your global freelancing career. Learn directly from certified industry experts in Naogaon and start earning globally." ) ); ?>
                    </p>
                </div>

                <div class="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                    <button @click="setTab('courses')" class="inline-flex items-center gap-2 px-7 py-3.5 bg-[#fdbb14] text-slate-950 rounded-xl font-black text-sm shadow-[0_4px_24px_rgba(253,187,20,0.35)] cursor-pointer transition-all hover:bg-[#e5a70f] active:scale-95">
                        Explore Courses
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </button>
                    <button @click="setTab('contact', true)" class="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-white/30 rounded-xl font-bold text-sm cursor-pointer transition-colors active:scale-95 backdrop-blur-sm">
                        <svg class="w-4 h-4 text-[#fdbb14]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                        Contact Admissions
                    </button>
                </div>

                <!-- Trust Bar -->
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
                    </div>
                </div>
            </div>

            <!-- Right interactive mock graphic/image frame -->
            <div class="relative w-full max-w-[460px] sm:max-w-[520px] lg:max-w-none mx-auto group">
                <div class="absolute inset-0 bg-[#012d7a]/60 rounded-2xl translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 -z-10 border border-white/10 transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5"></div>
                <div class="absolute -inset-3 border border-[#fdbb14]/20 rounded-3xl opacity-25 -z-20 pointer-events-none"></div>

                <div class="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-slate-950">
                    <img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbG-nTVLO703CxDpE6VFNXryqxLWLcaZ9PiE6KJxgROZOCqalMIBiplTlSs2m45rCbQZOnOJloxZrq0PaEfxiE1jFLM2uP1ujLZ7dIp1FMIUlz6NCQyWNAz-Xo7ZxLPQamDjUSWqxWM5zGhU3ULU6WgL8Hy8tYCTBtLVOuXBWbWue1BdARfl5KtU5CGdRUbv6ojV4Fccs821JG3FvGgSYzjVDN5lnjZozBfe7gRDs1vjKfp584yaVieiGPLatm2YQ6reeNWZ4wObsj" alt="Dream IT academy mentorship">
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none"></div>
                </div>

                <div class="absolute -top-4 -right-3 sm:-top-5 sm:-right-4 bg-white px-3.5 py-2 rounded-xl shadow-xl border border-slate-100 flex items-center gap-2 animate-float-drift z-10" style="animation-duration: 3.5s;">
                  <span class="relative flex h-2.5 w-2.5 shrink-0">
                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span class="text-[11px] font-black uppercase tracking-wider text-slate-800 whitespace-nowrap">Admissions Open</span>
                </div>
            </div>

        </div>
    </div>
</section>
