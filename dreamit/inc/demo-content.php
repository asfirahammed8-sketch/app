<?php
/**
 * Dream IT Mock Demo Content Loader
 *
 * @package DreamIT
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Hook onto Switch Theme or Activation to populate real mock metadata for Courses and Workshops
 */
function dreamit_load_mock_demo_content() {
	if ( get_option( 'dreamit_loaded_demo_content' ) ) {
		return;
	}

	// ── 1. Create Demo Course: Full Stack Web Development (MERN) ──
	$course_id_1 = wp_insert_post( array(
		'post_title'   => 'Full Stack Web Development (MERN)',
		'post_content' => 'Learn to build and deploy high-performance database-driven web applications using MongoDB, Express.js, React.js, and Node.js. Includes end-to-end projects.',
		'post_status'  => 'publish',
		'post_type'    => 'course',
	) );
	if ( ! is_wp_error( $course_id_1 ) ) {
		update_post_meta( $course_id_1, '_course_category', 'Web Development' );
		update_post_meta( $course_id_1, '_course_label', 'DEVELOPMENT' );
		update_post_meta( $course_id_1, '_course_rating', '4.8' );
		update_post_meta( $course_id_1, '_course_review_count', '85+' );
		update_post_meta( $course_id_1, '_course_duration', '6 Months' );
		update_post_meta( $course_id_1, '_course_original_price', '25000' );
		update_post_meta( $course_id_1, '_course_price', '15000' );
		update_post_meta( $course_id_1, '_course_features', "Verifiable Course Certification\nPrivate Tech Support Channel\nJob Placement Assistance\nFully Documented Capstone App" );
		update_post_meta( $course_id_1, '_course_syllabus', "HTML5, CSS3, & Modern Tailwind Frameworks\nJavaScript (ES6+) Syntax & DOM Architecture\nBuilding Interactive User Interfaces in React.js\nBackend Programming with Node.js & Express.js\nNoSQL Database Integration via MongoDB" );
	}

	// ── 2. Create Demo Course: Professional Graphics Design ──
	$course_id_2 = wp_insert_post( array(
		'post_title'   => 'Professional Graphics Design',
		'post_content' => 'Master industry-standard design tools like Adobe Photoshop, Illustrator, and InDesign to create stunning vector graphics, brand identities, and commercial layouts.',
		'post_status'  => 'publish',
		'post_type'    => 'course',
	) );
	if ( ! is_wp_error( $course_id_2 ) ) {
		update_post_meta( $course_id_2, '_course_category', 'Graphic Design' );
		update_post_meta( $course_id_2, '_course_label', 'DESIGN' );
		update_post_meta( $course_id_2, '_course_rating', '4.9' );
		update_post_meta( $course_id_2, '_course_review_count', '120+' );
		update_post_meta( $course_id_2, '_course_duration', '3 Months' );
		update_post_meta( $course_id_2, '_course_original_price', '15000' );
		update_post_meta( $course_id_2, '_course_price', '8500' );
		update_post_meta( $course_id_2, '_course_features', "Verifiable Course Certification\n10+ Live Portfolio Projects\nDedicated Marketplace Guidelines\nLifetime Group Mentorship Support" );
		update_post_meta( $course_id_2, '_course_syllabus', "Introduction to Graphic Elements & Color Theory\nVector Designing and Illustration using Illustrator\nAdvanced Photo Manipulation & Retouching in Photoshop\nCorporate Brand Identity & Logo Design Case Studies" );
	}

	// ── 3. Create Demo Course: Advanced Digital Marketing ──
	$course_id_3 = wp_insert_post( array(
		'post_title'   => 'Advanced Digital Marketing',
		'post_content' => 'Accelerate businesses with data-driven and high-converting advertising. Master SEO, Facebook ads, Google Analytics, search console, and social media platforms.',
		'post_status'  => 'publish',
		'post_type'    => 'course',
	) );
	if ( ! is_wp_error( $course_id_3 ) ) {
		update_post_meta( $course_id_3, '_course_category', 'Digital Marketing' );
		update_post_meta( $course_id_3, '_course_label', 'MARKETING' );
		update_post_meta( $course_id_3, '_course_rating', '4.9' );
		update_post_meta( $course_id_3, '_course_review_count', '200+' );
		update_post_meta( $course_id_3, '_course_duration', '4 Months' );
		update_post_meta( $course_id_3, '_course_original_price', '12000' );
		update_post_meta( $course_id_3, '_course_price', '6500' );
		update_post_meta( $course_id_3, '_course_features', "Verifiable Course Certification\nHands-on Ads Budget Spend\nFiverr & Upwork Freelance Sprints\nAnalytics Certificate Support" );
		update_post_meta( $course_id_3, '_course_syllabus', "Search Engine Optimization (SEO) & Audits\nSocial Media Marketing (SMM) Strategy\nAdvanced Facebook, Instagram & LinkedIn Paid Ads\nGoogle PPC Campaigns & Search Console Insights" );
	}

	// ── 4. Create Demo Event: AI & Career Development Workshop ──
	$event_id_1 = wp_insert_post( array(
		'post_title'   => 'AI & Career Development Workshop 2026',
		'post_content' => 'On June 15, 2026, Dream IT hosted the highly anticipated AI & Career Development Workshop. The event aimed to bridge the gap between traditional freelancing and modern AI-augmented productivity. Industry leaders shared real-world strategies for leveraging large language models and prompt engineering to improve code quality, speed up design workflows, and win premium contracts.',
		'post_status'  => 'publish',
		'post_type'    => 'event',
	) );
	if ( ! is_wp_error( $event_id_1 ) ) {
		update_post_meta( $event_id_1, '_event_category', 'Workshops' );
		update_post_meta( $event_id_1, '_event_date', 'June 15, 2026' );
		update_post_meta( $event_id_1, '_event_location', 'Dream IT Auditorium, Naogaon' );
		update_post_meta( $event_id_1, '_event_video_url', 'https://www.youtube.com/embed/dQw4w9WgXcQ' );
		update_post_meta( $event_id_1, '_event_photo_count', '24' );
	}

	// ── 5. Create Demo Event: Web Development Bootcamp Marathon ──
	$event_id_2 = wp_insert_post( array(
		'post_title'   => 'Web Development Bootcamp Marathon',
		'post_content' => 'The 48-hour Web Development Bootcamp brought together passionate coders in a high-intensity environment. Guided by our expert mentors, participants worked in teams to solve real-world problems using React, Node.js, and modern databases. The sprint ended in a lively showcase where students pitched their live web applications to tech recruiters, securing multiple paid internship offers on the spot.',
		'post_status'  => 'publish',
		'post_type'    => 'event',
	) );
	if ( ! is_wp_error( $event_id_2 ) ) {
		update_post_meta( $event_id_2, '_event_category', 'Bootcamps' );
		update_post_meta( $event_id_2, '_event_date', 'May 10, 2026' );
		update_post_meta( $event_id_2, '_event_location', 'Premium Lab 3, Dream IT Campus' );
		update_post_meta( $event_id_2, '_event_video_url', 'https://www.youtube.com/embed/dQw4w9WgXcQ' );
		update_post_meta( $event_id_2, '_event_photo_count', '18' );
	}

	// ── 6. Create Demo Event: Dream IT Programming Contest ──
	$event_id_3 = wp_insert_post( array(
		'post_title'   => 'Dream IT Programming Contest 2026',
		'post_content' => 'The Dream IT Programming Contest is an annual highlight testing logical thinking, speed, and clean code optimization. Competing across multiple divisions, students solved complex algorithmic challenges. The atmosphere was charged with excitement as live scoreboards tracked team submissions in real-time. Winners received cash rewards, trophies, and premium freelancing equipment sponsorships.',
		'post_status'  => 'publish',
		'post_type'    => 'event',
	) );
	if ( ! is_wp_error( $event_id_3 ) ) {
		update_post_meta( $event_id_3, '_event_category', 'Competitions' );
		update_post_meta( $event_id_3, '_event_date', 'April 22, 2026' );
		update_post_meta( $event_id_3, '_event_location', 'Main Campus Hall' );
		update_post_meta( $event_id_3, '_event_photo_count', '12' );
	}

	// ── 7. Create Demo Partner: Upwork ──
	wp_insert_post( array(
		'post_title'  => 'Upwork',
		'post_status' => 'publish',
		'post_type'   => 'partner',
	) );

	// ── 8. Create Demo Partner: Fiverr ──
	wp_insert_post( array(
		'post_title'  => 'Fiverr',
		'post_status' => 'publish',
		'post_type'   => 'partner',
	) );

	update_option( 'dreamit_loaded_demo_content', true );
}
add_action( 'after_switch_theme', 'dreamit_load_mock_demo_content' );
