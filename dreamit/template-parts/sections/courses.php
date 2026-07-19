<?php
/**
 * Dynamic Home Courses Carousel Section
 */
?>
<section class="py-20 bg-white dot-pattern overflow-hidden" id="courses-section">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Heading -->
        <div class="text-center max-w-3xl mx-auto mb-8">
          <span class="text-primary font-sans text-xs font-black uppercase tracking-[0.25em] mb-3 block">OUR CURRICULUM</span>
          <h2 class="font-display font-black text-3xl sm:text-4xl text-slate-900 mb-4 leading-tight">What You Will Learn</h2>
          <p class="font-sans text-sm sm:text-base text-slate-500 leading-relaxed max-w-2xl mx-auto">
            Choose your preferred IT track, view our high-demand professional categories, and unlock instant special offers.
          </p>
        </div>

        <!-- Slider Track Row -->
        <div class="relative mb-8 px-4 sm:px-14">
            <!-- Carousel Container viewport -->
            <div class="overflow-hidden">
                <div
                    class="flex transition-transform duration-500 ease-out"
                    :style="carouselTransform"
                >
                    <template x-for="(course, index) in coursesData" :key="course.id">
                        <div class="flex-shrink-0 px-3 py-2" :style="'width: ' + (100 / carouselCardsToShow) + '%'">
                            <div @click="selectCourse(course)" class="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full cursor-pointer">
                                <div class="relative aspect-video w-full overflow-hidden bg-slate-100">
                                    <img :src="course.image" :alt="course.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                                    <div class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
                                    <span class="absolute top-3 left-3 bg-primary/95 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs" x-text="course.label"></span>
                                </div>
                                <div class="p-6 flex flex-col flex-1 justify-between">
                                    <div>
                                        <span class="text-[10px] uppercase font-bold tracking-wider text-amber-500 block mb-1.5" x-text="course.category"></span>
                                        <h3 class="font-display font-bold text-base text-slate-900 mb-3 group-hover:text-primary transition-colors line-clamp-2 min-h-[3rem]" x-text="course.title"></h3>
                                        <p class="font-sans text-xs text-slate-500 leading-relaxed mb-6 line-clamp-2 min-h-[2.25rem]" x-text="course.description"></p>
                                    </div>
                                    <div class="space-y-4 pt-4 border-t border-slate-100 mt-auto">
                                        <div class="flex items-center justify-between">
                                            <div class="flex flex-col">
                                                <span class="text-[10px] text-slate-400 line-through font-medium leading-none" x-text="'৳' + parseInt(course.originalPrice).toLocaleString()"></span>
                                                <span class="text-lg font-black text-primary leading-tight mt-0.5" x-text="'৳' + parseInt(course.price).toLocaleString()"></span>
                                            </div>
                                            <div class="flex items-center gap-1 text-xs font-bold text-slate-600 bg-slate-50 px-2.5 py-1 rounded-md">
                                                <svg class="w-3.5 h-3.5 text-primary/60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                                <span x-text="course.duration"></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </template>
                </div>
            </div>

            <!-- Controls -->
            <button @click="prevCourseCarousel()" class="absolute left-0 sm:left-1 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-slate-200 bg-white hover:bg-[#002068]/5 flex items-center justify-center transition-all shadow-md active:scale-95 z-20 cursor-pointer">
                <svg class="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button @click="nextCourseCarousel()" class="absolute right-0 sm:right-1 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-slate-200 bg-white hover:bg-[#002068]/5 flex items-center justify-center transition-all shadow-md active:scale-95 z-20 cursor-pointer">
                <svg class="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
            </button>
        </div>

        <!-- Call to Action Banner -->
        <div class="rounded-2xl shadow-xl overflow-hidden relative p-8 md:p-12 border border-white/10 select-none isolation-isolate" style="background: radial-gradient(circle at top left, rgba(255,255,255,0.15), transparent 30%), linear-gradient(135deg, #00184b 0%, #012d7a 45%, #0b2e73 100%);">
          <div class="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div class="max-w-2xl text-center md:text-left">
              <h3 class="font-display font-bold text-2xl md:text-3xl text-white mb-3">Freelancing & Outsourcing Support</h3>
              <p class="font-sans text-sm md:text-base text-slate-200 leading-relaxed">
                Receive dedicated guidelines for online earning after completing your course. Master profile creation, portfolio building, and gig optimization strategies for marketplaces like Fiverr and Upwork.
              </p>
            </div>
            <div class="flex flex-col items-center gap-2 shrink-0 relative z-20">
              <button @click="setTab('courses')" class="bg-[#fdbb14] hover:bg-[#e5a70f] text-slate-950 font-black text-sm px-8 py-4 rounded-full shadow-lg transition-all active:scale-95 flex items-center gap-2 cursor-pointer">
                Start Earning Now
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </div>
          </div>
        </div>
    </div>
</section>
