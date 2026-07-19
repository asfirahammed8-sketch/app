<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>
<body <?php body_class( 'relative min-h-screen bg-[#fcf8f9] font-sans antialiased text-[#1b1b1c]' ); ?>>
<?php wp_body_open(); ?>

<!-- Main App Wrapper -->
<div id="page" class="min-h-screen flex flex-col justify-between" x-data="dreamitApp()">

    <!-- Dynamic Header -->
    <header
        class="fixed top-0 left-0 right-0 z-50 pt-0 px-0 transition-all duration-150"
        :class="isScrolled ? 'pt-4 px-4 sm:px-6 md:px-8' : 'pt-0 px-0'"
    >
        <div
            class="mx-auto max-w-7xl bg-transparent border-transparent shadow-none px-4 sm:px-6 lg:px-8 transition-all duration-150"
            :class="isScrolled ? 'max-w-6xl bg-white/92 backdrop-blur-md border border-slate-200/60 shadow-lg rounded-2xl px-6' : 'max-w-7xl bg-transparent border-transparent shadow-none px-4 sm:px-6 lg:px-8'"
        >
            <div
                class="flex justify-between items-center h-20 transition-all duration-150"
                :class="isScrolled ? 'h-16' : 'h-20'"
            >
                <!-- Logo & Brand -->
                <div
                    @click="setTab('home', true)"
                    class="flex items-center gap-0.5 cursor-pointer group flex-nowrap shrink-0 whitespace-nowrap"
                >
                    <?php
                    $custom_logo_id = get_theme_mod( 'custom_logo' );
                    $logo = wp_get_attachment_image_src( $custom_logo_id , 'full' );
                    if ( has_custom_logo() ) {
                        echo '<img src="' . esc_url( $logo[0] ) . '" alt="' . esc_attr( get_bloginfo( 'name' ) ) . '" class="h-[2.2em] w-auto object-contain shrink-0 transition-transform hover:scale-105">';
                    } else {
                        // Safe fallback logo link
                        echo '<img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwwh5bACHkeLKjavFbg1ow4gp0w9jo8AiUIW3B2SIhcJYlPHLO378ArVNJgpej5zAbDUS5b9Ak2NZxl17v5Tr1ujB4O1j6U6Q1XkUmejqxjGYglyqmUMiV_OKMbPazj36Jvu6rsdGGvRMK_74-vbJxvKxqKqzcJiygN1WmX09UxPCFvuKQwqlkLDNlRuGH2rcMSnPks9P5mooGPkAnm_7kroYRtHL1yDhcA8EzQ6ux0bgzvLwbqqSwE_OUGpAh-m3oEU1SFvm1Pc9x" alt="Logo" class="h-[2.2em] w-auto object-contain shrink-0 transition-transform hover:scale-105">';
                    }
                    ?>
                    <span
                        class="font-display font-black text-xl sm:text-2xl tracking-tighter leading-none shrink-0 whitespace-nowrap transition-colors"
                        :class="isScrolled ? 'text-[#002068]' : 'text-white'"
                    >
                        <?php bloginfo( 'name' ); ?>
                    </span>
                </div>

                <!-- Desktop Nav -->
                <div class="flex items-center gap-2 lg:gap-4">
                    <nav
                        class="hidden md:flex items-center gap-0.5 lg:gap-1.5 p-0.5 lg:p-1 rounded-full border transition-colors bg-white/5 border-white/10"
                        :class="isScrolled ? 'bg-slate-100/70 border-slate-200/50' : 'bg-white/5 border-white/10'"
                    >
                        <template x-for="tab in tabs" :key="tab.id">
                            <button
                                @click="setTab(tab.id)"
                                class="relative px-3 lg:px-4 py-1.5 lg:py-2 rounded-full font-sans text-[13px] lg:text-sm font-semibold tracking-wide cursor-pointer transition-colors"
                                :class="activeTab === tab.id ? (isScrolled ? 'text-white font-bold' : 'text-[#002068] font-bold') : (isScrolled ? 'text-slate-600 hover:text-[#002068] hover:bg-slate-200/40' : 'text-white/80 hover:text-white hover:bg-white/5')"
                            >
                                <div
                                    x-show="activeTab === tab.id"
                                    x-transition
                                    class="absolute inset-0 rounded-full z-0 shadow-sm"
                                    :class="isScrolled ? 'bg-[#002068]' : 'bg-white'"
                                ></div>
                                <span class="flex items-center gap-1 lg:gap-1.5 relative z-10 pointer-events-none">
                                    <span x-html="tab.icon"></span>
                                    <span x-text="tab.label"></span>
                                </span>
                            </button>
                        </template>
                    </nav>

                    <!-- Mobile Hamburger Menu Button -->
                    <button
                        @click="isMobileMenuOpen = !isMobileMenuOpen"
                        class="md:hidden p-2 rounded-xl border cursor-pointer transition-colors"
                        :class="isScrolled || isMobileMenuOpen ? 'text-slate-800 bg-slate-50 border-slate-200/80 hover:bg-slate-100' : 'text-white bg-white/10 border-white/15 hover:bg-white/15'"
                    >
                        <svg x-show="!isMobileMenuOpen" class="w-5 h-5 stroke-[2]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
                        <svg x-show="isMobileMenuOpen" class="w-5 h-5 stroke-[2]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
            </div>
        </div>

        <!-- Mobile Dropdown -->
        <div
            x-show="isMobileMenuOpen"
            x-transition
            class="md:hidden bg-white shadow-xl overflow-hidden mt-2 mx-4 rounded-2xl border border-slate-200/80"
            @click.away="isMobileMenuOpen = false"
            style="display: none;"
        >
            <div class="px-4 py-4 space-y-1">
                <template x-for="tab in tabs" :key="tab.id">
                    <button
                        @click="setTab(tab.id); isMobileMenuOpen = false;"
                        class="w-full flex items-center justify-between px-4 py-3.5 rounded-xl font-bold text-sm cursor-pointer transition-colors"
                        :class="activeTab === tab.id ? 'bg-[#002068]/5 text-[#002068]' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'"
                    >
                        <span class="flex items-center gap-3">
                            <span x-html="tab.icon"></span>
                            <span x-text="tab.label"></span>
                        </span>
                        <span x-show="activeTab === tab.id" class="w-1.5 h-1.5 rounded-full bg-[#002068]"></span>
                    </button>
                </template>
            </div>
        </div>
    </header>

    <!-- Main Content Area -->
    <main class="flex-1 pb-16 md:pb-0 overflow-hidden">
