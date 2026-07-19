<?php
/**
 * Dream IT 404 Error Template
 */

get_header();
?>

<div class="relative min-h-screen flex flex-col justify-center items-center text-center px-4 overflow-hidden py-32">
    <!-- Particles Backdrop -->
    <div class="absolute inset-0 z-0">
        <div class="absolute inset-0 bg-gradient-to-br from-[#00184b] via-[#002068] to-[#0b2e73]"></div>
        <div class="absolute inset-0 dot-pattern opacity-10"></div>
    </div>

    <div class="relative z-10 max-w-lg space-y-6 text-white">
        <div class="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/15 rounded-full backdrop-blur-sm">
            <span class="text-xs font-bold text-slate-100 uppercase tracking-wider">ERROR 404</span>
        </div>
        <h1 class="font-display font-black text-6xl sm:text-7xl text-[#fdbb14] leading-none">404</h1>
        <h2 class="font-display font-black text-2xl sm:text-3xl">Page Not Found</h2>
        <p class="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
            The page you are looking for does not exist, or has been moved to another digital campus.
        </p>
        <button
            @click="setTab('home', true)"
            class="inline-flex items-center gap-2 px-7 py-3.5 bg-[#fdbb14] text-slate-950 hover:bg-[#e5a70f] rounded-xl font-black text-sm shadow-[0_4px_24px_rgba(253,187,20,0.35)] cursor-pointer transition-all duration-200"
        >
            Back to Home
        </button>
    </div>
</div>

<?php
get_footer();
