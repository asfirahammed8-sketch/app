<?php
/**
 * Direct Contact and location details section
 */
?>
<section id="contact-us" class="py-24 bg-slate-50 relative overflow-hidden">
    <div class="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl pointer-events-none -z-10"></div>
    <div class="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-secondary-container/5 blur-3xl pointer-events-none -z-10"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center max-w-xl mx-auto mb-16">
            <h2 class="font-display font-black text-2xl sm:text-3xl text-slate-900 tracking-tight">Contact Us</h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <!-- Left messaging action hooks -->
            <div class="lg:col-span-7 flex flex-col justify-center">
                <h3 class="font-display font-black text-xl sm:text-2xl text-slate-900 tracking-tight mb-6">Direct Contact Channels</h3>
                <div class="flex-1 flex flex-col gap-6 justify-center">

                    <!-- WhatsApp -->
                    <div class="bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-primary/25 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6 group">
                        <div class="flex items-center gap-4">
                            <div class="w-14 h-14 rounded-xl border flex items-center justify-center shrink-0 p-2.5 bg-emerald-50 border-emerald-100">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" class="w-full h-full object-contain">
                            </div>
                            <div class="space-y-1">
                                <h4 class="font-display font-black text-slate-950 text-base sm:text-lg tracking-tight leading-none">WhatsApp Us</h4>
                                <div class="pt-0.5">
                                    <span class="font-sans text-xs font-semibold text-slate-600 bg-slate-100/70 px-2.5 py-1 rounded-md border border-slate-200/40 w-fit inline-flex items-center" x-text="contactPhone"></span>
                                </div>
                            </div>
                        </div>
                        <a :href="'https://wa.me/' + contactPhone.replace(/[^0-9]/g, '')" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs uppercase tracking-widest transition-all whitespace-nowrap shrink-0 cursor-pointer">
                            <span>Connect Now</span>
                            <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                        </a>
                    </div>

                    <!-- Messenger -->
                    <div class="bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-primary/25 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6 group">
                        <div class="flex items-center gap-4">
                            <div class="w-14 h-14 rounded-xl border flex items-center justify-center shrink-0 p-2.5 bg-blue-50 border-blue-100">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/b/be/Facebook_Messenger_logo_2020.svg" alt="Messenger" class="w-full h-full object-contain">
                            </div>
                            <div class="space-y-1">
                                <h4 class="font-display font-black text-slate-950 text-base sm:text-lg tracking-tight leading-none">Messenger</h4>
                                <div class="pt-0.5">
                                    <span class="font-sans text-xs font-semibold text-slate-600 bg-slate-100/70 px-2.5 py-1 rounded-md border border-slate-200/40 w-fit inline-flex items-center">m.me/dreamit</span>
                                </div>
                            </div>
                        </div>
                        <a href="https://m.me/dreamit" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary hover:bg-[#003399] text-white rounded-xl font-bold text-xs uppercase tracking-widest transition-all whitespace-nowrap shrink-0 cursor-pointer">
                            <span>Connect Now</span>
                            <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                        </a>
                    </div>

                </div>
            </div>

            <!-- Right contact specs card -->
            <div class="lg:col-span-5 flex flex-col bg-white p-8 rounded-2xl border border-slate-200/80 shadow-xs justify-between">
                <div>
                    <h4 class="font-display font-black text-lg sm:text-xl text-slate-900 tracking-tight border-b border-slate-100 pb-4 mb-6">Details</h4>
                    <div class="space-y-8">

                        <!-- Hotline -->
                        <div class="flex items-start gap-4">
                          <div class="w-12 h-12 bg-slate-100 border border-slate-200 rounded-xl flex items-center justify-center shrink-0 p-2.5 text-slate-850">
                              <svg class="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" fill="currentColor" stroke="none" /><path d="M14.05 2a9 9 0 0 1 7.95 7.95" /><path d="M14.05 6a5 5 0 0 1 3.95 3.95" /></svg>
                          </div>
                          <div class="flex-1">
                            <h5 class="font-display font-black text-base text-slate-950 mb-1 tracking-tight">Call Hotline</h5>
                            <p class="font-sans text-xs sm:text-sm text-slate-500 mb-2 leading-relaxed">Our helpdesk is active from 9:00 AM to 8:00 PM.</p>
                            <div class="flex flex-wrap items-center gap-3 mt-1.5">
                              <span class="font-sans text-base sm:text-lg font-black text-slate-900" x-text="contactPhone"></span>
                              <a :href="'tel:' + contactPhone" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary-container text-white font-bold text-[10px] uppercase tracking-wider transition-all cursor-pointer">
                                <span>Call Now</span>
                              </a>
                            </div>
                          </div>
                        </div>

                        <!-- Email -->
                        <div class="flex items-start gap-4">
                          <div class="w-12 h-12 bg-white border border-slate-200 rounded-xl flex items-center justify-center shrink-0 p-2.5">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" alt="Gmail" class="w-full h-full object-contain">
                          </div>
                          <div>
                            <h5 class="font-display font-black text-base text-slate-950 mb-1 tracking-tight">Official Support Email</h5>
                            <p class="font-sans text-xs sm:text-sm text-slate-500 mb-2 leading-relaxed">Write to us for any official collaborations or verification.</p>
                            <a href="mailto:<?php echo esc_attr( get_theme_mod( 'dreamit_email', 'info@dreamit.com' ) ); ?>" class="inline-flex items-center gap-1.5 font-sans text-sm sm:text-base font-semibold text-primary hover:text-primary-container transition-colors hover:underline">info@dreamit.com</a>
                          </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
