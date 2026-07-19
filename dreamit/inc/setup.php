<?php
/**
 * Dream IT Customizer and Core Theme Registration Setup
 *
 * @package DreamIT
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Configure Core Theme Supports
 */
function dreamit_theme_supports() {
	// Enable automatic feed links, title tag, custom logo and post thumbnails
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'custom-logo', array(
		'height'      => 100,
		'width'       => 250,
		'flex-height' => true,
		'flex-width'  => true,
	) );

	// Register Navigation menu regions
	register_nav_menus( array(
		'primary' => __( 'Primary Navigation Menu', 'dreamit' ),
	) );
}
add_action( 'after_setup_theme', 'dreamit_theme_supports' );

/**
 * Register customizer options for flexible, real-time homepage configurations
 */
function dreamit_customize_register( $wp_customize ) {
	// Section: Theme Settings
	$wp_customize->add_section( 'dreamit_theme_settings', array(
		'title'    => __( 'Dream IT Quick Options', 'dreamit' ),
		'priority' => 30,
	) );

	// Hero Heading Option
	$wp_customize->add_setting( 'dreamit_hero_heading', array(
		'default'   => __( 'Start Your Freelancing Career', 'dreamit' ),
		'sanitize_callback' => 'sanitize_text_field',
	) );
	$wp_customize->add_control( 'dreamit_hero_heading', array(
		'label'    => __( 'Hero Big Heading Underline Text', 'dreamit' ),
		'section'  => 'dreamit_theme_settings',
		'type'     => 'text',
	) );

	// Hero Subtitle
	$wp_customize->add_setting( 'dreamit_hero_subtitle', array(
		'default'   => __( 'Unlock high-demand tech skills and launch your global freelancing career. Learn directly from certified industry experts in Naogaon.', 'dreamit' ),
		'sanitize_callback' => 'sanitize_textarea_field',
	) );
	$wp_customize->add_control( 'dreamit_hero_subtitle', array(
		'label'    => __( 'Hero Paragraph Description', 'dreamit' ),
		'section'  => 'dreamit_theme_settings',
		'type'     => 'textarea',
	) );

	// About Paragraph
	$wp_customize->add_setting( 'dreamit_about_paragraph', array(
		'default'   => __( 'Our mission is to bridge the gap between traditional education and dynamic industry demands by providing practical, hands-on training in the latest technologies.', 'dreamit' ),
		'sanitize_callback' => 'sanitize_textarea_field',
	) );
	$wp_customize->add_control( 'dreamit_about_paragraph', array(
		'label'    => __( 'About Us Mission Text', 'dreamit' ),
		'section'  => 'dreamit_theme_settings',
		'type'     => 'textarea',
	) );

	// Phone Support
	$wp_customize->add_setting( 'dreamit_phone', array(
		'default'   => '+880 1234 567 890',
		'sanitize_callback' => 'sanitize_text_field',
	) );
	$wp_customize->add_control( 'dreamit_phone', array(
		'label'    => __( 'Admissions Phone Number', 'dreamit' ),
		'section'  => 'dreamit_theme_settings',
		'type'     => 'text',
	) );

	// Email Support
	$wp_customize->add_setting( 'dreamit_email', array(
		'default'   => 'info@dreamit.com',
		'sanitize_callback' => 'sanitize_email',
	) );
	$wp_customize->add_control( 'dreamit_email', array(
		'label'    => __( 'Admissions Support Email', 'dreamit' ),
		'section'  => 'dreamit_theme_settings',
		'type'     => 'text',
	) );

	// Address Support
	$wp_customize->add_setting( 'dreamit_address', array(
		'default'   => 'Main Road, Naogaon Sadar, Naogaon, Bangladesh',
		'sanitize_callback' => 'sanitize_text_field',
	) );
	$wp_customize->add_control( 'dreamit_address', array(
		'label'    => __( 'Admissions Campus Address', 'dreamit' ),
		'section'  => 'dreamit_theme_settings',
		'type'     => 'text',
	) );
}
add_action( 'customize_register', 'dreamit_customize_register' );


/**
 * Automatically create default front-page on theme activation to ensure plug-and-play experience
 */
function dreamit_theme_activation_routine() {
	if ( get_option( 'dreamit_installed_pages' ) ) {
		return;
	}

	// Create a placeholder Front Page
	$front_page_id = wp_insert_post( array(
		'post_title'     => 'Dream IT Home',
		'post_status'    => 'publish',
		'post_type'      => 'page',
		'post_content'   => 'This page was created automatically during theme activation.',
	) );

	if ( ! is_wp_error( $front_page_id ) ) {
		// Set front page reading settings
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $front_page_id );
	}

	update_option( 'dreamit_installed_pages', true );
}
add_action( 'after_switch_theme', 'dreamit_theme_activation_routine' );
