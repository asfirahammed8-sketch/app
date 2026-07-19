<?php
/**
 * Dream IT Standard Fallback Template
 */

get_header();
?>

<div class="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="prose max-w-none bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/60 shadow-sm">
        <?php
        if ( have_posts() ) :
            while ( have_posts() ) : the_post();
                the_title( '<h1 class="font-display font-black text-3xl sm:text-4xl text-[#002068] mb-6">', '</h1>' );
                the_content();
            endwhile;
        else :
            echo '<p>No content found.</p>';
        endif;
        ?>
    </div>
</div>

<?php
get_footer();
