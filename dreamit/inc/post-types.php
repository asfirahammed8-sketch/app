<?php
/**
 * Register Custom Post Types and Meta Fields securely
 *
 * @package DreamIT
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register CPTs
 */
function dreamit_register_custom_post_types() {
	// Course Post Type
	register_post_type( 'course', array(
		'labels'      => array(
			'name'          => __( 'Courses', 'dreamit' ),
			'singular_name' => __( 'Course', 'dreamit' ),
			'add_new_item'  => __( 'Add New Course', 'dreamit' ),
			'edit_item'     => __( 'Edit Course', 'dreamit' ),
		),
		'public'      => true,
		'has_archive' => false,
		'supports'    => array( 'title', 'editor', 'thumbnail' ),
		'menu_icon'   => 'dashicons-welcome-learn-more',
		'show_in_rest'=> true,
	) );

	// Event Post Type
	register_post_type( 'event', array(
		'labels'      => array(
			'name'          => __( 'Events', 'dreamit' ),
			'singular_name' => __( 'Event', 'dreamit' ),
			'add_new_item'  => __( 'Add New Event', 'dreamit' ),
			'edit_item'     => __( 'Edit Event', 'dreamit' ),
		),
		'public'      => true,
		'has_archive' => false,
		'supports'    => array( 'title', 'editor', 'thumbnail' ),
		'menu_icon'   => 'dashicons-calendar-alt',
		'show_in_rest'=> true,
	) );

	// Testimonial Post Type
	register_post_type( 'testimonial', array(
		'labels'      => array(
			'name'          => __( 'Testimonials', 'dreamit' ),
			'singular_name' => __( 'Testimonial', 'dreamit' ),
		),
		'public'      => true,
		'supports'    => array( 'title', 'editor', 'thumbnail' ),
		'menu_icon'   => 'dashicons-testimonial',
	) );

	// Partners CPT
	register_post_type( 'partner', array(
		'labels'      => array(
			'name'          => __( 'Partners', 'dreamit' ),
			'singular_name' => __( 'Partner', 'dreamit' ),
		),
		'public'      => true,
		'supports'    => array( 'title', 'thumbnail' ),
		'menu_icon'   => 'dashicons-groups',
	) );
}
add_action( 'init', 'dreamit_register_custom_post_types' );


/**
 * Register Secure Custom Meta Boxes for Course and Event properties
 */
function dreamit_add_custom_meta_boxes() {
	add_meta_box(
		'course_details',
		__( 'Course Details', 'dreamit' ),
		'dreamit_render_course_meta_box',
		'course',
		'normal',
		'high'
	);

	add_meta_box(
		'event_details',
		__( 'Event Details', 'dreamit' ),
		'dreamit_render_event_meta_box',
		'event',
		'normal',
		'high'
	);
}
add_action( 'add_meta_boxes', 'dreamit_add_custom_meta_boxes' );

/**
 * Render Course Meta fields securely
 */
function dreamit_render_course_meta_box( $post ) {
	wp_nonce_field( 'dreamit_save_course_meta', 'dreamit_course_nonce' );

	$category       = get_post_meta( $post->ID, '_course_category', true );
	$label          = get_post_meta( $post->ID, '_course_label', true );
	$rating         = get_post_meta( $post->ID, '_course_rating', true );
	$review_count   = get_post_meta( $post->ID, '_course_review_count', true );
	$duration       = get_post_meta( $post->ID, '_course_duration', true );
	$original_price = get_post_meta( $post->ID, '_course_original_price', true );
	$price          = get_post_meta( $post->ID, '_course_price', true );
	$syllabus       = get_post_meta( $post->ID, '_course_syllabus', true );
	$features       = get_post_meta( $post->ID, '_course_features', true );

	?>
	<div class="dreamit-meta-container" style="padding: 10px 0;">
		<p>
			<label style="display:block; font-weight:bold; margin-bottom:5px;" for="course_category"><?php _e( 'Category', 'dreamit' ); ?></label>
			<input type="text" id="course_category" name="course_category" value="<?php echo esc_attr( $category ); ?>" class="large-text" placeholder="e.g. Web Development">
		</p>
		<p>
			<label style="display:block; font-weight:bold; margin-bottom:5px;" for="course_label"><?php _e( 'Label/Tag', 'dreamit' ); ?></label>
			<input type="text" id="course_label" name="course_label" value="<?php echo esc_attr( $label ); ?>" class="large-text" placeholder="e.g. DEVELOPMENT">
		</p>
		<div style="display:flex; gap: 20px;">
			<p style="flex:1;">
				<label style="display:block; font-weight:bold; margin-bottom:5px;" for="course_rating"><?php _e( 'Rating (decimal)', 'dreamit' ); ?></label>
				<input type="text" id="course_rating" name="course_rating" value="<?php echo esc_attr( $rating ); ?>" class="widefat" placeholder="e.g. 4.9">
			</p>
			<p style="flex:1;">
				<label style="display:block; font-weight:bold; margin-bottom:5px;" for="course_review_count"><?php _e( 'Review Count Text', 'dreamit' ); ?></label>
				<input type="text" id="course_review_count" name="course_review_count" value="<?php echo esc_attr( $review_count ); ?>" class="widefat" placeholder="e.g. 120+">
			</p>
			<p style="flex:1;">
				<label style="display:block; font-weight:bold; margin-bottom:5px;" for="course_duration"><?php _e( 'Duration', 'dreamit' ); ?></label>
				<input type="text" id="course_duration" name="course_duration" value="<?php echo esc_attr( $duration ); ?>" class="widefat" placeholder="e.g. 3 Months">
			</p>
		</div>
		<div style="display:flex; gap: 20px;">
			<p style="flex:1;">
				<label style="display:block; font-weight:bold; margin-bottom:5px;" for="course_original_price"><?php _e( 'Original Price (numeric)', 'dreamit' ); ?></label>
				<input type="number" id="course_original_price" name="course_original_price" value="<?php echo esc_attr( $original_price ); ?>" class="widefat" placeholder="e.g. 15000">
			</p>
			<p style="flex:1;">
				<label style="display:block; font-weight:bold; margin-bottom:5px;" for="course_price"><?php _e( 'Discounted Price (numeric)', 'dreamit' ); ?></label>
				<input type="number" id="course_price" name="course_price" value="<?php echo esc_attr( $price ); ?>" class="widefat" placeholder="e.g. 8500">
			</p>
		</div>
		<p>
			<label style="display:block; font-weight:bold; margin-bottom:5px;" for="course_syllabus"><?php _e( 'Syllabus Modules (One item per line)', 'dreamit' ); ?></label>
			<textarea id="course_syllabus" name="course_syllabus" rows="5" class="large-text" placeholder="Introduction to Graphic elements&#10;Vector Designing with Illustrator"><?php echo esc_textarea( $syllabus ); ?></textarea>
		</p>
		<p>
			<label style="display:block; font-weight:bold; margin-bottom:5px;" for="course_features"><?php _e( 'Key features (One item per line)', 'dreamit' ); ?></label>
			<textarea id="course_features" name="course_features" rows="4" class="large-text" placeholder="Verifiable Course Certification&#10;10+ Live Portfolio Projects"><?php echo esc_textarea( $features ); ?></textarea>
		</p>
	</div>
	<?php
}

/**
 * Render Event Meta fields securely
 */
function dreamit_render_event_meta_box( $post ) {
	wp_nonce_field( 'dreamit_save_event_meta', 'dreamit_event_nonce' );

	$category       = get_post_meta( $post->ID, '_event_category', true );
	$date           = get_post_meta( $post->ID, '_event_date', true );
	$location       = get_post_meta( $post->ID, '_event_location', true );
	$video_url      = get_post_meta( $post->ID, '_event_video_url', true );
	$photo_count    = get_post_meta( $post->ID, '_event_photo_count', true );
	$gallery_photos = get_post_meta( $post->ID, '_event_gallery_photos', true );

	?>
	<div class="dreamit-meta-container" style="padding: 10px 0;">
		<p>
			<label style="display:block; font-weight:bold; margin-bottom:5px;" for="event_category"><?php _e( 'Event Category', 'dreamit' ); ?></label>
			<input type="text" id="event_category" name="event_category" value="<?php echo esc_attr( $category ); ?>" class="large-text" placeholder="e.g. Workshops, Competitions">
		</p>
		<div style="display:flex; gap: 20px;">
			<p style="flex:1;">
				<label style="display:block; font-weight:bold; margin-bottom:5px;" for="event_date"><?php _e( 'Event Date Text', 'dreamit' ); ?></label>
				<input type="text" id="event_date" name="event_date" value="<?php echo esc_attr( $date ); ?>" class="widefat" placeholder="e.g. June 15, 2026">
			</p>
			<p style="flex:1;">
				<label style="display:block; font-weight:bold; margin-bottom:5px;" for="event_location"><?php _e( 'Location', 'dreamit' ); ?></label>
				<input type="text" id="event_location" name="event_location" value="<?php echo esc_attr( $location ); ?>" class="widefat" placeholder="e.g. Dream IT Auditorium, Naogaon">
			</p>
		</div>
		<p>
			<label style="display:block; font-weight:bold; margin-bottom:5px;" for="event_video_url"><?php _e( 'Recap Video Embed URL (optional)', 'dreamit' ); ?></label>
			<input type="url" id="event_video_url" name="event_video_url" value="<?php echo esc_url( $video_url ); ?>" class="large-text" placeholder="e.g. https://www.youtube.com/embed/dQw4w9WgXcQ">
		</p>
		<p>
			<label style="display:block; font-weight:bold; margin-bottom:5px;" for="event_photo_count"><?php _e( 'Photo Gallery Count Indicator', 'dreamit' ); ?></label>
			<input type="number" id="event_photo_count" name="event_photo_count" value="<?php echo esc_attr( $photo_count ); ?>" class="small-text" placeholder="e.g. 24">
		</p>
		<p>
			<label style="display:block; font-weight:bold; margin-bottom:5px;" for="event_gallery_photos"><?php _e( 'Gallery Photos URLs (One URL per line)', 'dreamit' ); ?></label>
			<textarea id="event_gallery_photos" name="event_gallery_photos" rows="5" class="large-text" placeholder="Paste Unsplash or other photo CDN links here..."></textarea>
		</p>
	</div>
	<?php
}

/**
 * Securely Save Meta Boxes Values
 */
function dreamit_save_meta_boxes( $post_id ) {
	// Course meta safe save
	if ( isset( $_POST['dreamit_course_nonce'] ) && wp_verify_nonce( $_POST['dreamit_course_nonce'], 'dreamit_save_course_meta' ) ) {
		if ( isset( $_POST['course_category'] ) ) {
			update_post_meta( $post_id, '_course_category', sanitize_text_field( $_POST['course_category'] ) );
		}
		if ( isset( $_POST['course_label'] ) ) {
			update_post_meta( $post_id, '_course_label', sanitize_text_field( $_POST['course_label'] ) );
		}
		if ( isset( $_POST['course_rating'] ) ) {
			update_post_meta( $post_id, '_course_rating', sanitize_text_field( $_POST['course_rating'] ) );
		}
		if ( isset( $_POST['course_review_count'] ) ) {
			update_post_meta( $post_id, '_course_review_count', sanitize_text_field( $_POST['course_review_count'] ) );
		}
		if ( isset( $_POST['course_duration'] ) ) {
			update_post_meta( $post_id, '_course_duration', sanitize_text_field( $_POST['course_duration'] ) );
		}
		if ( isset( $_POST['course_original_price'] ) ) {
			update_post_meta( $post_id, '_course_original_price', sanitize_text_field( $_POST['course_original_price'] ) );
		}
		if ( isset( $_POST['course_price'] ) ) {
			update_post_meta( $post_id, '_course_price', sanitize_text_field( $_POST['course_price'] ) );
		}
		if ( isset( $_POST['course_syllabus'] ) ) {
			update_post_meta( $post_id, '_course_syllabus', sanitize_textarea_field( $_POST['course_syllabus'] ) );
		}
		if ( isset( $_POST['course_features'] ) ) {
			update_post_meta( $post_id, '_course_features', sanitize_textarea_field( $_POST['course_features'] ) );
		}
	}

	// Event meta safe save
	if ( isset( $_POST['dreamit_event_nonce'] ) && wp_verify_nonce( $_POST['dreamit_event_nonce'], 'dreamit_save_event_meta' ) ) {
		if ( isset( $_POST['event_category'] ) ) {
			update_post_meta( $post_id, '_event_category', sanitize_text_field( $_POST['event_category'] ) );
		}
		if ( isset( $_POST['event_date'] ) ) {
			update_post_meta( $post_id, '_event_date', sanitize_text_field( $_POST['event_date'] ) );
		}
		if ( isset( $_POST['event_location'] ) ) {
			update_post_meta( $post_id, '_event_location', sanitize_text_field( $_POST['event_location'] ) );
		}
		if ( isset( $_POST['event_video_url'] ) ) {
			update_post_meta( $post_id, '_event_video_url', esc_url_raw( $_POST['event_video_url'] ) );
		}
		if ( isset( $_POST['event_photo_count'] ) ) {
			update_post_meta( $post_id, '_event_photo_count', sanitize_text_field( $_POST['event_photo_count'] ) );
		}
		if ( isset( $_POST['event_gallery_photos'] ) ) {
			update_post_meta( $post_id, '_event_gallery_photos', sanitize_textarea_field( $_POST['event_gallery_photos'] ) );
		}
	}
}
add_action( 'save_post', 'dreamit_save_meta_boxes' );
