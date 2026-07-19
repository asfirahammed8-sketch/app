<?php
/**
 * Interactive Events & Photo Gallery Grid section template
 */
?>
<section id="our-events" class="py-24 bg-slate-50 relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <!-- Header -->
        <div class="max-w-2xl space-y-4 mb-16">
          <h2 class="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight leading-none">
            Events & Practical Workshops
          </h2>
          <p class="font-sans text-base text-slate-600">
            Discover how Dream IT Academy is fostering a dynamic, world-class tech and freelancing ecosystem in Naogaon through bootcamps, masterclasses, and networking sessions.
          </p>
        </div>

        <!-- 3-Column dynamic loop -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <template x-for="event in eventsData.slice(0, 3)" :key="event.id">
                <div @click="openEventDetail(event)" class="cursor-pointer group bg-white rounded-3xl overflow-hidden border border-slate-200/75 hover:border-primary/20 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                    <div class="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                        <img :src="event.image" :alt="event.title" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102">
                        <span class="absolute top-4 left-4 bg-slate-950/85 backdrop-blur-xs text-white font-sans text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md" x-text="event.category"></span>
                        <span x-show="event.videoAvailable" class="absolute top-4 right-4 bg-emerald-600 text-white font-sans text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md flex items-center gap-1 shadow-xs">
                            <svg class="w-2.5 h-2.5 fill-white" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                            Video Highlights
                        </span>

                        <div class="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-center items-center gap-3 p-4 z-10">
                            <button class="px-5 py-2.5 bg-white text-slate-950 font-sans text-xs font-black uppercase tracking-wider rounded-lg shadow-sm hover:bg-slate-50 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer">
                                <svg class="w-3.5 h-3.5 text-[#002068]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                View Event Details
                            </button>
                        </div>
                    </div>

                    <div class="p-6 space-y-4 flex-grow flex flex-col justify-between">
                        <div class="space-y-2.5">
                            <div class="flex items-center gap-1.5 text-slate-400 font-sans text-xs font-semibold">
                                <svg class="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                <span x-text="event.date"></span>
                            </div>
                            <h4 class="font-display font-black text-lg text-slate-900 hover:text-primary transition-colors duration-200 line-clamp-2 leading-snug tracking-tight" x-text="event.title"></h4>
                            <p class="font-sans text-xs sm:text-sm text-slate-500 line-clamp-2 leading-relaxed" x-text="event.summary"></p>
                        </div>
                        <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                            <button @click.stop="shareEventSpotlight(event)" class="text-slate-500 hover:text-primary font-sans text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shrink-0">
                                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 10.742l4.887-2.443m0 2.443l-4.887 2.443m1.414-8.086a3.307 3.307 0 113.307-3.307 3.307 3.307 0 01-3.307 3.307zm0 13.228a3.307 3.307 0 113.307-3.307 3.307 3.307 0 01-3.307 3.307zm0-6.614a3.307 3.307 0 113.307-3.307 3.307 3.307 0 01-3.307 3.307z" /></svg>
                                Share Event
                            </button>
                            <span class="text-primary hover:text-primary-container font-sans text-xs font-black uppercase tracking-wider flex items-center gap-1">Learn Story</span>
                        </div>
                    </div>
                </div>
            </template>
        </div>

        <div class="mt-16 text-center">
          <button @click="setTab('events')" class="inline-flex items-center gap-2 px-8 py-4 bg-[#002068] hover:bg-[#002068]/90 text-white font-sans font-black text-xs uppercase tracking-widest rounded-xl shadow-md hover:shadow-lg transition-all duration-300 active:scale-95 group cursor-pointer">
            <span>Explore All Academy Events</span>
            <svg class="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </button>
        </div>

    </div>
</section>
