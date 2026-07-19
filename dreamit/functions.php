<?php
/**
 * Dream IT Theme Functions
 *
 * @package DreamIT
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

// Define Theme Constants.
define( 'DREAMIT_THEME_VERSION', '1.0.0' );
define( 'DREAMIT_THEME_DIR', get_template_directory() );
define( 'DREAMIT_THEME_URI', get_template_directory_uri() );

// Load Inc files.
require_once DREAMIT_THEME_DIR . '/inc/setup.php';
require_once DREAMIT_THEME_DIR . '/inc/enqueue.php';
require_once DREAMIT_THEME_DIR . '/inc/post-types.php';
require_once DREAMIT_THEME_DIR . '/inc/demo-content.php';
