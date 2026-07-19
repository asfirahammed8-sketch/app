<?php
/**
 * Dream IT Front Page Template (The Core Interactive SPA)
 *
 * @package DreamIT
 */

get_header();
?>

<!-- Home Tab View -->
<div x-show="activeTab === 'home' || activeTab === 'about' || activeTab === 'contact'" x-transition:enter="transition ease-out duration-300" x-transition:enter-start="opacity-0 translate-y-4" x-transition:enter-end="opacity-100 translate-y-0" class="space-y-0">
    <?php get_template_part( 'template-parts/sections/hero' ); ?>
    <?php get_template_part( 'template-parts/sections/partners' ); ?>
    <?php get_template_part( 'template-parts/sections/courses' ); ?>
    <?php get_template_part( 'template-parts/sections/gallery' ); ?>
    <?php get_template_part( 'template-parts/sections/choose-us' ); ?>
    <?php get_template_part( 'template-parts/sections/about' ); ?>
    <?php get_template_part( 'template-parts/sections/contact' ); ?>
</div>

<!-- Courses Tab View -->
<div x-show="activeTab === 'courses'" x-transition:enter="transition ease-out duration-300" x-transition:enter-start="opacity-0 translate-y-4" x-transition:enter-end="opacity-100 translate-y-0" style="display: none;">
    <!-- Course Catalog View -->
    <div x-show="!selectedCourse" class="space-y-0">
        <!-- Courses Catalog Hero -->
        <div class="relative pt-32 pb-40 px-4 text-center overflow-hidden isolation-isolate select-none">
            <!-- Background Layer with ParticleHeroBackground -->
            <div class="absolute inset-0 z-0">
                <div class="absolute inset-0 bg-gradient-to-br from-[#00184b] via-[#002068] to-[#0b2e73]"></div>
                <div class="absolute inset-0 dot-pattern opacity-40"></div>
                <!-- Drift blobs -->
                <div class="absolute rounded-full blur-3xl animate-float-drift bg-white/10 opacity-10" style="top: 8%; left: 6%; width: 18rem; height: 18rem;"></div>
                <div class="absolute rounded-full blur-3xl animate-float-drift bg-white/10 opacity-10" style="bottom: 12%; right: 10%; width: 20rem; height: 20rem;"></div>
            </div>

            <div class="max-w-3xl mx-auto space-y-6 relative z-10">
                <h1 class="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tighter">
                    Build Your Career with <span class="text-[#fdbb14] relative inline-block">Practical Skills<span class="absolute bottom-1 left-0 w-full h-[6px] bg-[#fdbb14]/20 rounded-full"></span></span>
                </h1>
                <p class="font-sans text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed font-medium">
                    Equip yourself with premium industry skills under expert mentors. Learn top-tier digital curriculum, build dynamic portfolios, and access active global freelancing opportunities.
                </p>
            </div>
        </div>

        <!-- Search and Filter Panel -->
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 mb-10">
            <div class="bg-white/95 backdrop-blur rounded-2xl card-shadow p-5 sm:p-6 space-y-5 border border-slate-200/60 lg:sticky lg:top-24">
                <div class="flex flex-col xl:flex-row gap-3 items-stretch">
                    <div class="relative flex-1">
                        <svg class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        <input
                            x-model="courseSearch"
                            class="w-full pl-11 pr-12 py-3.5 rounded-2xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all font-sans text-sm bg-slate-50 placeholder:text-slate-400 shadow-inner"
                            placeholder="Search courses by name or description…"
                            type="text"
                        >
                        <button
                            x-show="courseSearch"
                            @click="courseSearch = ''"
                            class="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                        >
                            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>

                    <div class="flex flex-wrap items-center gap-2">
                        <button
                            x-show="courseSearch || selectedCourseCategory !== 'all'"
                            @click="courseSearch = ''; selectedCourseCategory = 'all';"
                            class="shrink-0 flex items-center gap-2 px-4 py-3 rounded-2xl border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                        >
                            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            Reset
                        </button>
                        <div class="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">
                            <svg class="w-3.5 h-3.5 text-[#002068]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
                            <span x-text="filteredCourses.length + ' results'"></span>
                        </div>
                    </div>
                </div>

                <div class="flex items-center gap-2 overflow-x-auto pb-1 hide-scrollbar">
                    <button
                        @click="selectedCourseCategory = 'all'"
                        class="shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-full font-sans text-xs font-black uppercase tracking-[0.15em] transition-all border"
                        :class="selectedCourseCategory === 'all' ? 'bg-[#002068] text-white border-[#002068] shadow-md' : 'bg-white text-slate-600 border-slate-200 hover:border-primary/30 hover:text-primary hover:bg-[#002068]/5'"
                    >
                        <span>All</span>
                        <span class="text-[10px] font-black px-1.5 py-0.5 rounded-full leading-none" :class="selectedCourseCategory === 'all' ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-500'" x-text="coursesData.length"></span>
                    </button>
                    <template x-for="category in courseCategories" :key="category">
                        <button
                            @click="selectedCourseCategory = category"
                            class="shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-full font-sans text-xs font-black uppercase tracking-[0.15em] transition-all border"
                            :class="selectedCourseCategory === category ? 'bg-[#002068] text-white border-[#002068] shadow-md' : 'bg-white text-slate-600 border-slate-200 hover:border-[#002068]/30 hover:text-[#002068] hover:bg-[#002068]/5'"
                        >
                            <span x-text="category"></span>
                            <span class="text-[10px] font-black px-1.5 py-0.5 rounded-full leading-none" :class="selectedCourseCategory === category ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-500'" x-text="coursesData.filter(c => c.category === category).length"></span>
                        </button>
                    </template>
                </div>
            </div>
        </div>

        <!-- Catalog Courses Grid -->
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                <template x-for="course in paginatedCourses" :key="course.id">
                    <div
                        @click="selectCourse(course)"
                        class="cursor-pointer group flex h-full flex-col overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-sm hover:border-primary/20 hover:shadow-md transition-all duration-300"
                    >
                        <div class="relative aspect-video overflow-hidden bg-slate-900">
                            <img :src="course.image" :alt="course.title" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy">
                            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                            <div class="absolute left-3 top-3 flex flex-wrap gap-2">
                                <span class="rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] bg-[#fdbb14] text-slate-950" x-text="course.label"></span>
                            </div>
                            <div x-show="course.originalPrice > course.price" class="absolute right-3 top-3 rounded-full border border-white/20 bg-white/90 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-slate-900 shadow-sm">
                                <span x-text="Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100) + '% OFF'"></span>
                            </div>
                        </div>

                        <div class="flex flex-1 flex-col p-5 sm:p-6">
                            <div class="mb-3">
                                <span class="text-[10px] font-black uppercase tracking-[0.24em] text-[#002068]/80" x-text="course.category"></span>
                                <h3 class="mt-2 font-display text-lg font-black leading-snug text-slate-900 group-hover:text-primary transition-colors duration-200" x-text="course.title"></h3>
                            </div>
                            <p class="font-sans text-sm leading-relaxed text-slate-600 line-clamp-2" x-text="course.description"></p>

                            <div class="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-4">
                                <div class="flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1.5">
                                    <svg class="h-3.5 w-3.5 fill-[#fdbb14] text-[#fdbb14]" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                    <span class="font-bold text-slate-700" x-text="course.rating"></span>
                                    <span x-text="'(' + course.reviewCount + ')'"></span>
                                </div>
                                <div class="flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1.5">
                                    <svg class="h-3.5 w-3.5 text-[#002068]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    <span x-text="course.duration"></span>
                                </div>
                            </div>

                            <div class="mt-4 flex items-end justify-between border-t border-slate-100 pt-4">
                                <div>
                                    <div class="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Starting from</div>
                                    <div class="mt-1 flex items-baseline gap-2">
                                        <span class="text-sm text-slate-400 line-through" x-text="'৳' + parseInt(course.originalPrice).toLocaleString()"></span>
                                        <span class="text-lg font-black text-primary" x-text="'৳' + parseInt(course.price).toLocaleString()"></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </template>
            </div>

            <!-- Load More Controls -->
            <div x-show="filteredCourses.length > coursesPerPage" class="flex flex-col items-center gap-3">
                <div class="w-full max-w-xs bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div class="bg-[#002068] h-full rounded-full transition-all duration-500" :style="'width: ' + ((coursesPerPage / filteredCourses.length) * 100) + '%'"></div>
                </div>
                <p class="font-sans text-xs text-slate-400" x-text="'Showing ' + Math.min(coursesPerPage, filteredCourses.length) + ' of ' + filteredCourses.length + ' courses'"></p>
                <button
                    x-show="coursesPerPage < filteredCourses.length"
                    @click="coursesPerPage += 6"
                    class="flex items-center gap-2.5 bg-[#002068] hover:bg-[#002068]/90 text-white font-black text-xs uppercase tracking-[0.18em] px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 cursor-pointer mt-1"
                >
                    <span>Load More Courses</span>
                    <span class="bg-white/25 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">+</span>
                </button>
            </div>

            <!-- Empty State -->
            <div x-show="filteredCourses.length === 0" class="text-center py-24 bg-slate-50 rounded-2xl border border-slate-200/60 max-w-xl mx-auto">
                <svg class="w-14 h-14 text-slate-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                <h3 class="font-display font-bold text-xl text-[#002068] mb-2">No Courses Found</h3>
                <p class="font-sans text-sm text-slate-500 mb-6 max-w-xs mx-auto">Try resetting filters or checking spelling.</p>
                <button @click="courseSearch = ''; selectedCourseCategory = 'all';" class="bg-[#002068] text-white px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wide hover:bg-primary-container transition-all shadow-md">Reset Filters</button>
            </div>
        </div>
    </div>

    <!-- Course Detail Deep Dive View -->
    <div x-show="selectedCourse" class="space-y-0" style="display: none;">
        <div class="relative text-white pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden select-none isolation-isolate">
            <!-- Background Layer with ParticleHeroBackground -->
            <div class="absolute inset-0 z-0">
                <div class="absolute inset-0 bg-gradient-to-br from-[#00184b] via-[#002068] to-[#0b2e73]"></div>
                <div class="absolute inset-0 dot-pattern opacity-40"></div>
                <!-- Drift blobs -->
                <div class="absolute rounded-full blur-3xl animate-float-drift bg-white/10 opacity-10" style="top: 8%; left: 6%; width: 18rem; height: 18rem;"></div>
            </div>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <button
                    @click="closeCourseDetail()"
                    class="inline-flex items-center gap-2 text-white/80 hover:text-white font-sans text-xs font-bold uppercase tracking-widest mb-8 bg-white/10 hover:bg-white/20 px-4 py-2.5 rounded-full transition-all active:scale-95 border border-white/15 cursor-pointer"
                >
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    Back to Course List
                </button>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div class="lg:col-span-7 space-y-6">
                        <div class="flex flex-wrap items-center gap-3">
                            <span class="bg-[#fdbb14] text-slate-950 text-[10px] font-black uppercase tracking-[0.25em] px-3.5 py-2 rounded-sm border border-white/10 shadow-xs" x-text="selectedCourse?.label"></span>
                            <span class="bg-white/10 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3.5 py-2 rounded-sm border border-white/10 flex items-center gap-1.5">
                                <svg class="w-3.5 h-3.5 text-[#fdbb14] animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
                                Globally Recognized Syllabus
                            </span>
                        </div>

                        <h1 class="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1] tracking-tighter" x-text="selectedCourse?.title"></h1>
                        <p class="font-sans text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl font-medium" x-text="selectedCourse?.description"></p>

                        <div class="flex flex-wrap items-center gap-6 pt-2 text-xs sm:text-sm text-white/90">
                          <div class="flex items-center gap-1.5">
                            <svg class="w-5 h-5 text-[#fdbb14] fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                            <span class="font-bold text-white" x-text="selectedCourse?.rating"></span>
                            <span class="text-white/75" x-text="'(' + selectedCourse?.reviewCount + ' Ratings)'"></span>
                          </div>
                          <div class="w-1.5 h-1.5 bg-white/30 rounded-full hidden sm:block"></div>
                          <div class="flex items-center gap-1.5">
                            <svg class="w-5 h-5 text-[#fdbb14]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <span class="font-bold uppercase tracking-wider text-[11px] text-white/80">Duration:</span>
                            <span x-text="selectedCourse?.duration"></span>
                          </div>
                          <div class="w-1.5 h-1.5 bg-white/30 rounded-full hidden sm:block"></div>
                          <div class="flex items-center gap-1.5">
                            <svg class="w-5 h-5 text-[#fdbb14]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                            <span class="font-semibold">Batch Limit: 25 Students max</span>
                          </div>
                        </div>
                    </div>

                    <div class="lg:col-span-5">
                        <div class="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 text-slate-900 shadow-xl relative overflow-hidden">
                            <div class="absolute top-0 right-0 bg-[#fdbb14] text-slate-950 text-[9px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-bl-xl shadow-xs">50% Discount Active</div>
                            <div class="space-y-6">
                                <div>
                                    <div class="flex items-center gap-2">
                                        <span class="text-lg sm:text-xl text-slate-400 line-through decoration-slate-400 font-black block tracking-wide" x-text="'৳' + parseInt(selectedCourse?.originalPrice).toLocaleString() + ' BDT'"></span>
                                        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">(Original Price)</span>
                                    </div>
                                    <div class="flex items-baseline gap-2 mt-2">
                                        <span class="font-display font-black text-4xl sm:text-5xl text-[#002068]" x-text="'৳' + parseInt(selectedCourse?.price).toLocaleString()"></span>
                                        <span class="text-xs font-black uppercase tracking-widest text-[#002068] bg-[#002068]/5 px-2.5 py-1 rounded-sm border border-[#002068]/10">BDT (One-Time)</span>
                                    </div>
                                    <p class="text-xs text-slate-500 font-semibold mt-2.5 leading-relaxed">*Includes lifetime lab access, certificates, and job placement support modules. No hidden charges.</p>
                                </div>

                                <div class="space-y-3.5 border-t border-slate-100 pt-6">
                                    <h3 class="font-sans text-[10px] font-black uppercase tracking-[0.2em] text-[#002068]">What is included in this seat:</h3>
                                    <ul class="space-y-2.5 text-xs sm:text-sm">
                                        <template x-for="feat in selectedCourse?.features" :key="feat">
                                            <li class="flex gap-2.5 items-start">
                                                <svg class="w-4.5 h-4.5 text-[#22c55e] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                                <span class="text-slate-600 font-medium leading-tight" x-text="feat"></span>
                                            </li>
                                        </template>
                                        <li class="flex gap-2.5 items-start">
                                            <svg class="w-4.5 h-4.5 text-[#22c55e] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            <span class="text-slate-600 font-medium leading-tight">Verifiable Online Certification</span>
                                        </li>
                                    </ul>
                                </div>

                                <button @click="openWhatsAppRegistration()" class="block w-full text-center bg-[#002068] hover:bg-[#fdbb14] hover:text-slate-950 text-white font-black text-xs uppercase tracking-[0.2em] py-4 rounded-full transition-all active:scale-95 shadow-md duration-300">Request Admission Counseling</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div class="lg:col-span-8 space-y-12">
                    <!-- Interactive Week syllabus outline inside course details -->
                    <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/60 space-y-6 shadow-sm">
                        <div class="border-b border-slate-100 pb-4">
                            <h2 class="font-display font-black text-2xl text-[#002068] flex items-center gap-2 tracking-tight">
                                <svg class="w-6 h-6 text-[#fdbb14]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                Syllabus PDF Document Viewer
                            </h2>
                            <p class="font-sans text-xs text-slate-500 mt-1 font-semibold">Interact with the official digital curriculum document directly on your screen.</p>
                        </div>

                        <!-- Simulated PDF Frame -->
                        <div class="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                            <div class="bg-slate-800 text-slate-100 px-4 py-3 flex flex-wrap items-center justify-between gap-4 border-b border-slate-900">
                                <div class="flex items-center gap-3 min-w-0">
                                    <span class="bg-[#fdbb14] text-slate-950 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs shrink-0 shadow-xs">PDF</span>
                                    <span class="font-mono text-xs text-slate-300 truncate tracking-wide" x-text="(selectedCourse?.title || '').replace(/\s+/g, '_') + '_Official_Syllabus.pdf'"></span>
                                </div>
                                <div class="flex items-center gap-6">
                                    <div class="flex items-center gap-2 font-mono text-xs">
                                        <button @click="pdfPage = 1" :disabled="pdfPage === 1" class="p-1 rounded-sm hover:bg-slate-700 disabled:opacity-40 text-slate-300 hover:text-white transition-all"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg></button>
                                        <span class="text-slate-300 select-none">Page <span class="text-white font-bold" x-text="pdfPage"></span> of 2</span>
                                        <button @click="pdfPage = 2" :disabled="pdfPage === 2" class="p-1 rounded-sm hover:bg-slate-700 disabled:opacity-40 text-slate-300 hover:text-white transition-all"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg></button>
                                    </div>
                                    <div class="hidden sm:flex items-center gap-2 font-mono text-xs">
                                        <button @click="pdfZoom = Math.max(80, pdfZoom - 10)" :disabled="pdfZoom <= 80" class="p-1 rounded-sm hover:bg-slate-700 disabled:opacity-40 text-slate-300 transition-all"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg></button>
                                        <span class="text-slate-300 w-12 text-center select-none" x-text="pdfZoom + '%'"></span>
                                        <button @click="pdfZoom = Math.min(130, pdfZoom + 10)" :disabled="pdfZoom >= 130" class="p-1 rounded-sm hover:bg-slate-700 disabled:opacity-40 text-slate-300 transition-all"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg></button>
                                    </div>
                                </div>
                            </div>

                            <div class="bg-slate-100/80 p-4 sm:p-8 overflow-x-auto flex justify-center min-h-[450px]">
                                <div
                                    class="bg-white border border-slate-200/80 shadow-md p-8 sm:p-12 font-sans select-none relative transition-all duration-300 flex flex-col justify-between"
                                    :style="'width: 100%; max-width: ' + (580 * (pdfZoom / 100)) + 'px; min-height: ' + (680 * (pdfZoom / 100)) + 'px; font-size: ' + (13 * (pdfZoom / 100)) + 'px;'"
                                >
                                    <div class="flex items-center justify-between border-b-2 border-[#002068]/10 pb-4 mb-6">
                                        <div class="text-left">
                                            <span class="font-display font-black tracking-wider text-xs text-primary block">PROFESSIONAL TRAINING SYLLABUS</span>
                                            <span class="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mt-0.5">Professional Certified Track</span>
                                        </div>
                                        <div class="text-right font-mono text-[9px] text-slate-400">DocRef: SYL-2026.01</div>
                                    </div>

                                    <!-- PDF Page 1 -->
                                    <div x-show="pdfPage === 1" class="space-y-6 flex-1 text-left">
                                        <div class="text-center space-y-2">
                                            <span class="inline-block bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm border border-primary/10">Academic Syllabus Guide</span>
                                            <h3 class="font-display font-black text-xl text-primary leading-tight uppercase tracking-tight" x-text="selectedCourse?.title"></h3>
                                        </div>
                                        <div class="grid grid-cols-2 gap-4 border-y border-slate-100 py-3 text-xs font-mono">
                                            <div class="text-left">
                                                <span class="text-slate-400 block uppercase font-bold text-[9px]">Course Length</span>
                                                <span class="text-primary font-bold" x-text="selectedCourse?.duration"></span>
                                            </div>
                                            <div class="text-left">
                                                <span class="text-slate-400 block uppercase font-bold text-[9px]">Certification</span>
                                                <span class="text-primary font-bold">Verifiable Qualification</span>
                                            </div>
                                        </div>
                                        <div class="space-y-3 text-left">
                                            <h4 class="font-display font-bold text-sm text-primary uppercase tracking-wider border-b border-slate-100 pb-1">1. Course Objective & Scope</h4>
                                            <p class="text-slate-600 leading-relaxed text-xs" x-text="selectedCourse?.description"></p>
                                        </div>
                                    </div>

                                    <!-- PDF Page 2 -->
                                    <div x-show="pdfPage === 2" class="space-y-6 flex-1 text-left" style="display: none;">
                                        <div class="space-y-3">
                                            <h4 class="font-display font-bold text-sm text-primary uppercase tracking-wider border-b border-slate-100 pb-1 text-center">3. Detailed Syllabus Outline</h4>
                                            <div class="space-y-3 text-slate-700">
                                                <template x-for="(syllabusItem, idx) in selectedCourse?.syllabus" :key="syllabusItem">
                                                    <div class="bg-slate-50 border border-slate-100 rounded-lg p-3 text-left">
                                                        <div class="flex items-center gap-2 mb-1">
                                                            <span class="bg-[#002068] text-white text-[9px] font-mono font-extrabold h-4 px-1.5 rounded-sm flex items-center justify-center shrink-0" x-text="'MODULE ' + (idx + 1)"></span>
                                                            <span class="font-display font-bold text-xs text-primary leading-tight" x-text="syllabusItem"></span>
                                                        </div>
                                                    </div>
                                                </template>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="border-t border-slate-100 pt-3 mt-6 flex items-center justify-between text-[9px] font-mono text-slate-400">
                                        <div>© <?php echo date('Y'); ?> Professional Syllabus. All rights reserved.</div>
                                        <div>Page <span x-text="pdfPage"></span> of 2</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Counselors Contact Widget -->
                <div class="lg:col-span-4 space-y-6">
                    <div class="bg-[#002068] text-white p-6 rounded-2xl shadow-md relative overflow-hidden">
                      <div class="absolute inset-0 opacity-5 dot-pattern"></div>
                      <div class="space-y-3 relative z-10">
                        <span class="text-[#fdbb14] font-sans text-[10px] font-black uppercase tracking-[0.25em] block">ADMISSION HOTLINE</span>
                        <h3 class="font-display font-black text-lg text-white leading-tight">Need Free Career Guidance?</h3>
                        <p class="font-sans text-xs text-white/85 leading-relaxed font-medium">
                          Confused about which track to select? Speak directly with our student counselor now.
                        </p>
                        <div class="pt-2">
                          <p class="font-mono text-base sm:text-lg font-black text-[#fdbb14]" x-text="contactPhone"></p>
                        </div>
                      </div>
                    </div>

                    <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/65 space-y-6 shadow sticky top-24">
                        <div class="space-y-1">
                            <div class="inline-flex items-center gap-1 text-[10px] text-emerald-600 font-bold uppercase tracking-widest bg-emerald-50 px-2.5 py-1 rounded-sm border border-emerald-100">
                              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block"></span>
                              Instant Booking Support
                            </div>
                            <h3 class="font-display font-black text-lg text-primary tracking-tight">Reserve Your Seat</h3>
                            <p class="font-sans text-xs text-slate-500 leading-relaxed font-semibold">Connect with our admissions officer directly on WhatsApp to secure your slot, discuss discounts, class times, and complete your registration.</p>
                        </div>
                        <button @click="openWhatsAppRegistration()" class="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-xs uppercase tracking-wider py-4 rounded-full shadow-md flex items-center justify-center gap-2.5 text-center cursor-pointer">
                            <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.432 2.521 1.221 3.511l-.805 2.943 3.013-.79c.961.524 2.052.802 3.167.803l.002.001c3.181 0 5.768-2.586 5.769-5.766 0-1.54-.599-2.987-1.689-4.078-1.09-1.091-2.538-1.69-4.079-1.69zm3.39 8.162c-.146.415-.845.815-1.157.86-.312.044-.69.074-1.688-.321-1.071-.424-1.758-1.517-1.811-1.588-.053-.07-.442-.587-.442-1.127 0-.54.282-.804.384-.91.101-.105.221-.132.298-.132.077 0 .153.001.219.004.07.003.163-.026.255.197.102.247.348.847.378.91.03.061.015.132-.015.193-.031.061-.046.09-.092.146-.046.056-.098.125-.138.167-.046.046-.094.097-.041.189.053.092.235.388.503.627.345.308.637.404.729.447.092.043.146.031.199-.031.053-.061.229-.267.29-.401.061-.134.122-.113.206-.082.084.031.534.252.625.297.092.045.153.067.176.105.022.038.022.219-.124.634z" /></svg>
                            Contact on WhatsApp
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Events Tab View -->
<div x-show="activeTab === 'events'" x-transition:enter="transition ease-out duration-300" x-transition:enter-start="opacity-0 translate-y-4" x-transition:enter-end="opacity-100 translate-y-0" class="bg-slate-50 min-h-screen pb-24 relative overflow-hidden" style="display: none;">
    <!-- Page Hero -->
    <div class="relative pt-32 pb-20 overflow-hidden border-b border-slate-800 text-white">
        <!-- Background Layer with ParticleHeroBackground -->
        <div class="absolute inset-0 z-0">
            <div class="absolute inset-0 bg-gradient-to-br from-[#00184b] via-[#002068] to-[#0b2e73]"></div>
            <div class="absolute inset-0 dot-pattern opacity-40"></div>
        </div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div class="max-w-3xl space-y-4">
            <h1 class="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
              Events & Co-Curriculars
            </h1>
            <p class="font-sans text-sm sm:text-base text-slate-200 leading-relaxed">
              Explore photo galleries, workshop materials, video replays, and summaries of past bootcamps, contests, and practical masterclasses hosted by Dream IT.
            </p>
          </div>
        </div>
    </div>

    <!-- Main Section Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-12 space-y-12">
        <!-- Filters panel -->
        <div class="bg-white/95 backdrop-blur rounded-2xl p-6 border border-slate-200/60 shadow-xs space-y-6">
            <div class="flex flex-col md:flex-row gap-4 items-stretch justify-between">
                <div class="relative flex-1 max-w-lg">
                    <svg class="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    <input
                        type="text"
                        x-model="eventSearch"
                        placeholder="Search events by title, description, or location..."
                        class="w-full bg-slate-50/80 text-slate-800 placeholder-slate-400 font-sans text-sm pl-12 pr-28 py-3.5 rounded-xl border border-slate-200/85 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all shadow-inner"
                    >
                    <div class="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        <button x-show="eventSearch" @click="eventSearch = ''" class="p-1 rounded-full text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                        <span class="font-sans text-[10px] font-extrabold uppercase tracking-wider bg-slate-200/60 text-slate-600 px-2.5 py-1 rounded-md" x-text="filteredEvents.length + ' Events'"></span>
                    </div>
                </div>

                <button
                    x-show="eventSearch || selectedEventCategory !== 'all'"
                    @click="eventSearch = ''; selectedEventCategory = 'all';"
                    class="font-sans text-xs font-bold text-red-500 hover:text-red-600 transition-colors flex items-center gap-1.5 px-4 py-2.5 rounded-xl hover:bg-red-50/50 cursor-pointer"
                >
                    <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    Reset Filters
                </button>
            </div>

            <!-- Categories bar -->
            <div class="border-t border-slate-100 pt-5">
                <div class="flex items-center gap-2 mb-3 text-slate-400">
                    <svg class="w-4 h-4 text-[#002068]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
                    <span class="font-sans text-xs font-black uppercase tracking-widest text-slate-400">Filter by Category</span>
                </div>
                <div class="flex gap-2 overflow-x-auto pb-2 scroll-smooth hide-scrollbar">
                    <button
                        @click="selectedEventCategory = 'all'"
                        class="group shrink-0 rounded-full border px-4 py-2.5 font-sans text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer flex items-center gap-2"
                        :class="selectedEventCategory === 'all' ? 'border-[#002068] bg-[#002068] text-white shadow-md' : 'border-slate-200/60 bg-slate-50 text-slate-600 hover:border-[#002068]/30 hover:bg-[#002068]/5'"
                    >
                        <span>All Events</span>
                        <span class="inline-flex items-center justify-center text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none" :class="selectedEventCategory === 'all' ? 'bg-white/20 text-white' : 'bg-slate-200/70 text-slate-500'" x-text="eventsData.length"></span>
                    </button>
                    <template x-for="cat in eventCategories" :key="cat">
                        <button
                            @click="selectedEventCategory = cat"
                            class="group shrink-0 rounded-full border px-4 py-2.5 font-sans text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer flex items-center gap-2"
                            :class="selectedEventCategory === cat ? 'border-[#002068] bg-[#002068] text-white shadow-md' : 'border-slate-200/60 bg-slate-50 text-slate-600 hover:border-[#002068]/30 hover:bg-[#002068]/5'"
                        >
                            <span x-text="cat"></span>
                            <span class="inline-flex items-center justify-center text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none" :class="selectedEventCategory === cat ? 'bg-white/20 text-white' : 'bg-slate-200/70 text-slate-500'" x-text="eventsData.filter(e => e.category === cat).length"></span>
                        </button>
                    </template>
                </div>
            </div>
        </div>

        <!-- Grid Results -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <template x-for="event in paginatedEvents" :key="event.id">
                <div @click="openEventDetail(event)" class="cursor-pointer group bg-white rounded-3xl overflow-hidden border border-slate-200/75 hover:border-primary/20 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                    <div class="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                        <img :src="event.image" :alt="event.title" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" loading="lazy">
                        <span class="absolute top-4 left-4 bg-slate-950/85 backdrop-blur-xs text-white font-sans text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md" x-text="event.category"></span>
                        <span x-show="event.videoAvailable" class="absolute top-4 right-4 bg-emerald-600 text-white font-sans text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md flex items-center gap-1 shadow-xs">
                            <svg class="w-2.5 h-2.5 fill-white" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                            Video Highlights
                        </span>
                        <div class="absolute inset-0 bg-[#002068]/90 opacity-0 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-center items-center gap-3 p-4 z-10">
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

        <!-- Pagination Controls -->
        <div x-show="filteredEvents.length > eventsPerPage" class="flex flex-col items-center gap-3">
            <div class="w-full max-w-xs bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div class="bg-[#002068] h-full rounded-full transition-all duration-500" :style="'width: ' + ((eventsPerPage / filteredEvents.length) * 100) + '%'"></div>
            </div>
            <p class="font-sans text-xs text-slate-400" x-text="'Showing ' + Math.min(eventsPerPage, filteredEvents.length) + ' of ' + filteredEvents.length + ' events'"></p>
            <button
                x-show="eventsPerPage < filteredEvents.length"
                @click="eventsPerPage += 6"
                class="flex items-center gap-2.5 bg-[#002068] hover:bg-[#002068]/90 text-white font-black text-xs uppercase tracking-[0.18em] px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 cursor-pointer mt-1"
            >
                <span>Load More Events</span>
                <span class="bg-white/25 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">+</span>
            </button>
        </div>
    </div>
</div>

<!-- Immersive Dedicated Event Modal details popup -->
<div
    x-show="activeEventDetail"
    class="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-md flex justify-center p-0 sm:p-4 md:p-6 lg:p-10"
    style="display: none;"
>
    <div
        @click.away="activeEventDetail = null"
        class="bg-slate-50 w-full max-w-5xl rounded-none sm:rounded-3xl shadow-2xl overflow-hidden relative border border-slate-100 flex flex-col h-fit my-auto"
    >
        <button @click="activeEventDetail = null" class="absolute top-4 right-4 z-40 bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 w-9 h-9 rounded-full flex items-center justify-center transition-all border border-slate-200 shadow-sm cursor-pointer">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div class="relative aspect-[21/9] min-h-[220px] bg-slate-950">
            <img :src="activeEventDetail?.image" :alt="activeEventDetail?.title" class="w-full h-full object-cover opacity-60">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
            <div class="absolute bottom-6 left-6 right-6 space-y-2">
                <span class="px-3 py-1 rounded-full bg-[#fdbb14] text-slate-950 font-sans text-[10px] font-black uppercase tracking-widest" x-text="activeEventDetail?.category"></span>
                <h3 class="font-display font-black text-xl sm:text-2xl md:text-3xl text-white tracking-tight leading-tight max-w-3xl" x-text="activeEventDetail?.title"></h3>
            </div>
        </div>

        <div class="bg-white border-b border-slate-200/50 px-6 sm:px-8 py-4 flex flex-wrap items-center gap-4 text-xs font-sans text-slate-600 font-medium">
            <div class="flex items-center gap-2">
                <svg class="w-4 h-4 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                <span>Date: <strong class="text-slate-900" x-text="activeEventDetail?.date"></strong></span>
            </div>
            <div class="flex items-center gap-2">
                <svg class="w-4 h-4 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <span>Venue: <strong class="text-slate-900" x-text="activeEventDetail?.location"></strong></span>
            </div>
        </div>

        <div class="p-6 sm:p-8 md:p-10 max-w-4xl mx-auto w-full space-y-10">
            <div class="space-y-3">
                <h4 class="font-display font-black text-lg sm:text-xl text-slate-900 border-b border-slate-200/60 pb-2">Event Summary & Highlights</h4>
                <p class="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed font-medium" x-text="activeEventDetail?.story"></p>
            </div>

            <!-- Video Replay Frame -->
            <div x-show="activeEventDetail?.videoAvailable" class="space-y-4">
                <h4 class="font-display font-black text-lg sm:text-xl text-slate-900 border-b border-slate-200/60 pb-2 flex items-center gap-2">
                    <svg class="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                    Live Event Broadcast & Recap
                </h4>
                <div class="aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 relative border border-slate-800 shadow-sm group">
                    <iframe :src="activeEventDetail?.videoUrl" title="Recap Video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="w-full h-full border-0 absolute inset-0"></iframe>
                </div>
            </div>

            <div class="pt-8 border-t border-slate-200/50 flex justify-center">
                <button @click="activeEventDetail = null" class="px-8 py-3 bg-slate-900 hover:bg-slate-800 text-white font-sans text-xs font-bold uppercase tracking-widest rounded-xl transition-all cursor-pointer shadow-md">Close Details</button>
            </div>
        </div>
    </div>
</div>

<!-- Share Modal Spotlight -->
<div
    x-show="sharingEventSpotlight"
    class="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex justify-center p-4 md:p-6"
    style="display: none;"
>
    <div @click.away="sharingEventSpotlight = null" class="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden my-auto border border-slate-100 flex flex-col">
        <div class="p-6 border-b border-slate-100 flex items-center justify-between">
            <div class="space-y-1">
                <span class="text-[10px] text-primary font-black uppercase tracking-wider block">Share Event Spotlight</span>
                <h3 class="font-display font-black text-xl text-slate-900 tracking-tight">Spread the Word</h3>
            </div>
            <button @click="sharingEventSpotlight = null" class="bg-slate-100 hover:bg-slate-200 text-slate-700 w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </div>
        <div class="p-6 space-y-5">
            <div class="space-y-2">
                <label class="font-sans text-xs font-bold text-slate-600 block">Copy Shareable Message</label>
                <div class="relative">
                    <textarea readonly class="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-600 font-sans font-medium h-24 focus:outline-none resize-none" x-text="'🌟 Check out this incredible event at Dream IT Academy Naogaon: &quot;' + sharingEventSpotlight?.title + '&quot; on ' + sharingEventSpotlight?.date + '! Link: ' + window.location.origin + '?event=' + sharingEventSpotlight?.id"></textarea>
                    <button @click="copyShareMessage();" class="absolute bottom-3 right-3 bg-primary hover:bg-primary-container text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-1 cursor-pointer transition-all active:scale-95 shadow-xs">
                        <span x-text="copiedShareMessage ? 'Copied!' : 'Copy'"></span>
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>

<?php
get_footer();
