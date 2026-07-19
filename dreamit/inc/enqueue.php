<?php
/**
 * Dream IT Script and Asset Enqueues File
 *
 * @package DreamIT
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register and enqueue Styles and Scripts securely
 */
function dreamit_enqueue_assets() {
	// 1. Enqueue Tailwind App Stylesheet compiled from React project
	wp_enqueue_style( 'dreamit-tailwind', DREAMIT_THEME_URI . '/assets/css/app.css', array(), DREAMIT_THEME_VERSION );

	// 2. Load Google Fonts (Poppins & Hind Siliguri)
	wp_enqueue_style( 'dreamit-google-fonts', 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&family=Hind+Siliguri:wght@300;400;500;600;700&display=swap', array(), null );

	// 3. Load Offline-Ready Alpine.js Engine from trusted CDN for seamless reactivity
	wp_enqueue_script( 'dreamit-alpine', 'https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js', array(), '3.13.0', true );

	// 4. Enqueue App reactivity JS handler
	wp_enqueue_script( 'dreamit-app-js', DREAMIT_THEME_URI . '/assets/js/app.js', array(), DREAMIT_THEME_VERSION, true );

	// ── 5. Localize and pass dynamic metadata values from WP_Query to Alpine JS ──
	$courses = array();
	$course_query = new WP_Query( array(
		'post_type'      => 'course',
		'posts_per_page' => -1,
		'post_status'    => 'publish',
	) );
	if ( $course_query->have_posts() ) {
		while ( $course_query->have_posts() ) {
			$course_query->the_post();
			$syllabus_raw = get_post_meta( get_the_ID(), '_course_syllabus', true );
			$features_raw = get_post_meta( get_the_ID(), '_course_features', true );

			$courses[] = array(
				'id'            => (string) get_the_ID(),
				'title'         => get_the_title(),
				'category'      => get_post_meta( get_the_ID(), '_course_category', true ) ?: 'Uncategorized',
				'label'         => get_post_meta( get_the_ID(), '_course_label', true ) ?: 'ACADEMY',
				'image'         => get_the_post_thumbnail_url( get_the_ID(), 'large' ) ?: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoGvNcJRji7tbs3laTjvKHwzCu-PUouv6Xf5ejGteEQzyLru2Gd3add41Q26hcAUnxElR_xA3oo4qK8Bkogb2W43YD3l5CrkEAAdngC2oynZWTf_rXdN1XNee_rfEGxHxv9JWgXCc5Qvo5s-I6zr32I_FutBiy3vYN7Hhy-EVKgHgrj_yRMvRo4qBz39XOth2vlWv3dC3MBpzojVK3ti0yBatuDTEjkvnFpUkacBoVeHAzxWEFBqxt88fI8DqeI3GzaDdR17ZETDyQ',
				'rating'        => get_post_meta( get_the_ID(), '_course_rating', true ) ?: '4.9',
				'reviewCount'   => get_post_meta( get_the_ID(), '_course_review_count', true ) ?: '150+',
				'duration'      => get_post_meta( get_the_ID(), '_course_duration', true ) ?: '3 Months',
				'originalPrice' => (int) get_post_meta( get_the_ID(), '_course_original_price', true ) ?: 15000,
				'price'         => (int) get_post_meta( get_the_ID(), '_course_price', true ) ?: 8500,
				'description'   => get_the_content(),
				'syllabus'      => $syllabus_raw ? array_map( 'trim', explode( "\n", str_replace( "\r", '', $syllabus_raw ) ) ) : array(),
				'features'      => $features_raw ? array_map( 'trim', explode( "\n", str_replace( "\r", '', $features_raw ) ) ) : array(),
			);
		}
		wp_reset_postdata();
	}

	$events = array();
	$event_query = new WP_Query( array(
		'post_type'      => 'event',
		'posts_per_page' => -1,
		'post_status'    => 'publish',
	) );
	if ( $event_query->have_posts() ) {
		while ( $event_query->have_posts() ) {
			$event_query->the_post();
			$events[] = array(
				'id'             => (string) get_the_ID(),
				'title'          => get_the_title(),
				'category'       => get_post_meta( get_the_ID(), '_event_category', true ) ?: 'Workshops',
				'date'           => get_post_meta( get_the_ID(), '_event_date', true ) ?: 'June 15, 2026',
				'location'       => get_post_meta( get_the_ID(), '_event_location', true ) ?: 'Dream IT Auditorium, Naogaon',
				'summary'        => get_the_excerpt() ?: get_the_content(),
				'story'          => get_the_content(),
				'videoAvailable' => get_post_meta( get_the_ID(), '_event_video_url', true ) ? true : false,
				'videoUrl'       => get_post_meta( get_the_ID(), '_event_video_url', true ) ?: '',
				'image'          => get_the_post_thumbnail_url( get_the_ID(), 'large' ) ?: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA74OMQ6hQpi93vOUHRvk15E4uE_bL5O-cUkmW0kdvcBfNv4WSnGG--qDViVMli06CeyRDn2zZGao88YMQD6xF3kS_lNw5nypx0lanhMJ6SmjHjzEScgq9TnFVg3AAyL57h15GfWLDEa8DM353SMRgFjZReLVDogyZKdbuF1VrUYzJBKPXTrqzXZXDky2WQoju3yic8-F0cmJq24D9nNigF5ylCC2pM-oA5TMOWXcBqEK8CR4L4BBKRAFmEiUvmmg70y82_vU7NyDBo',
			);
		}
		wp_reset_postdata();
	}

	wp_localize_script( 'dreamit-app-js', 'dreamitThemeSettings', array(
		'courses' => $courses,
		'events'  => $events,
		'phone'   => get_theme_mod( 'dreamit_phone', '+880 1234 567 890' ),
	) );
}
add_action( 'wp_enqueue_scripts', 'dreamit_enqueue_assets' );
