<?php
/**
 * Plugin Name: Generate Design – Content Types
 * Description: Portfolio projects (with Disciplines and Services) and Testimonials as custom post types, plus simple edit boxes for their fields.
 * Version:     1.1.0
 *
 * A must-use plugin so the content survives a theme change. Elementor reads these fields through
 * Dynamic Tags (Post Custom Field, Post Terms and the "Project" tags in gd-elementor.php), and the
 * Loop Grid / Taxonomy Filter / Search widgets query the post types and taxonomies directly.
 *
 *   portfolio    title = project, excerpt = summary (optional), featured image = card thumbnail, order = Page Attributes → Order
 *                gd_client, gd_primary (card tag), gd_industry, gd_case (1 = full case study),
 *                gd_challenge, gd_approach, gd_result (the story timeline, shown when "challenge" is filled),
 *                gd_hl1_value / gd_hl1_label … gd_hl3_* (highlights), gd_gallery (attachment IDs, first = cover),
 *                gd_link (live site), gd_source (original page), gd_testimonial (ID of a Testimonial to quote)
 *   discipline   taxonomy on portfolio (Branding, Packaging, …)
 *   service      taxonomy on portfolio (Packaging design, Logo design, …), kept in the order they were entered
 *   testimonial  title = person's name, content = the quote, gd_role, gd_rating (1–5), gd_initials (auto)
 */

defined( 'ABSPATH' ) || exit;

add_action( 'init', function () {
	register_post_type( 'portfolio', [
		'labels'        => [
			'name' => 'Portfolio', 'singular_name' => 'Project', 'menu_name' => 'Portfolio', 'all_items' => 'All Projects',
			'add_new' => 'Add Project', 'add_new_item' => 'Add New Project', 'edit_item' => 'Edit Project', 'new_item' => 'New Project',
			'view_item' => 'View Project', 'search_items' => 'Search Projects', 'not_found' => 'No projects found',
		],
		'public'        => true,
		'has_archive'   => false,                 // the Work page is the archive
		'rewrite'       => [ 'slug' => 'project', 'with_front' => false ],
		'menu_icon'     => 'dashicons-portfolio',
		'menu_position' => 5,
		'supports'      => [ 'title', 'editor', 'excerpt', 'thumbnail', 'page-attributes', 'custom-fields', 'revisions' ],
		'show_in_rest'  => true,
	] );

	register_taxonomy( 'discipline', [ 'portfolio' ], [
		'labels'            => [ 'name' => 'Disciplines', 'singular_name' => 'Discipline', 'menu_name' => 'Disciplines', 'add_new_item' => 'Add New Discipline' ],
		'hierarchical'      => true,
		'public'            => true,
		'show_admin_column' => true,
		'rewrite'           => [ 'slug' => 'discipline', 'with_front' => false ],
		'show_in_rest'      => true,
	] );

	register_taxonomy( 'service', [ 'portfolio' ], [
		'labels'            => [ 'name' => 'Services', 'singular_name' => 'Service', 'menu_name' => 'Services', 'add_new_item' => 'Add New Service', 'separate_items_with_commas' => 'Separate services with commas (they show in this order)' ],
		'hierarchical'      => false,
		'public'            => false,             // listed on the project page only, no archive pages
		'show_ui'           => true,
		'show_admin_column' => true,
		'show_in_rest'      => true,
		'sort'              => true,              // remember the order the services were entered …
		'args'              => [ 'orderby' => 'term_order' ], // … and always list them in that order
	] );

	register_post_type( 'testimonial', [
		'labels'              => [
			'name' => 'Testimonials', 'singular_name' => 'Testimonial', 'all_items' => 'All Testimonials',
			'add_new' => 'Add Testimonial', 'add_new_item' => 'Add New Testimonial', 'edit_item' => 'Edit Testimonial',
			'not_found' => 'No testimonials found', 'title_placeholder' => 'Client name',
		],
		'public'              => false,           // shown on pages only, no single URLs
		'show_ui'             => true,
		'show_in_menu'        => true,
		'exclude_from_search' => true,
		'menu_icon'           => 'dashicons-format-quote',
		'menu_position'       => 6,
		'supports'            => [ 'title', 'editor', 'thumbnail', 'page-attributes', 'custom-fields' ],
		'show_in_rest'        => true,
	] );

	foreach ( [ 'portfolio', 'testimonial' ] as $type ) {
		foreach ( array_keys( gd_ct_fields( $type ) ) as $key ) {
			register_post_meta( $type, $key, [ 'type' => 'string', 'single' => true, 'show_in_rest' => true, 'auth_callback' => fn() => current_user_can( 'edit_posts' ) ] );
		}
	}
	register_post_meta( 'testimonial', 'gd_initials', [ 'type' => 'string', 'single' => true, 'show_in_rest' => true, 'auth_callback' => fn() => current_user_can( 'edit_posts' ) ] );
} );

add_filter( 'enter_title_here', fn( $text, $post ) => 'testimonial' === $post->post_type ? 'Client name' : $text, 10, 2 );

/* ---------- fields: key => [ label, kind, help ] ---------- */

function gd_ct_fields( $type ) {
	if ( 'testimonial' === $type ) {
		return [
			'gd_role'   => [ 'Role and company', 'text' ],
			'gd_rating' => [ 'Rating (1–5)', 'number' ],
		];
	}
	$f = [
		'gd_client'    => [ 'Client', 'text' ],
		'gd_primary'   => [ 'Main discipline', 'text', 'Shown on the project card and in the breadcrumb, e.g. Packaging.' ],
		'gd_industry'  => [ 'Industry', 'text', 'Leave empty to show the disciplines instead.' ],
		'gd_case'      => [ 'Full case study', 'checkbox', 'Unticked = catalogue entry: the cover image is shown whole on a light background.' ],
		'gd_challenge' => [ 'The challenge', 'textarea', 'Fill these three to show the “From brief to result” story; leave empty for the short “About this project” box.' ],
		'gd_approach'  => [ 'Our approach', 'textarea' ],
		'gd_result'    => [ 'The result', 'textarea' ],
	];
	foreach ( [ 1, 2, 3 ] as $n ) {
		$f[ "gd_hl{$n}_value" ] = [ "Highlight $n", 'text', 1 === $n ? 'Big figure or phrase, e.g. “Real fruit”. Highlights show under the story when the first one is filled.' : '' ];
		$f[ "gd_hl{$n}_label" ] = [ "Highlight $n text", 'text' ];
	}
	return $f + [
		'gd_gallery'     => [ 'Gallery', 'gallery', 'The first image is the large cover; the rest form the “Up close” gallery. Empty = the featured image is the cover.' ],
		'gd_link'        => [ 'Live site', 'url', 'If set, the facts show “Live site” with this link.' ],
		'gd_source'      => [ 'Original page', 'url', 'The project on generatedesign.com (used when there is no live site).' ],
		'gd_testimonial' => [ 'Quote', 'testimonial', 'Show a testimonial on this project.' ],
	];
}

add_action( 'add_meta_boxes', function () {
	foreach ( [ 'portfolio' => 'Project details', 'testimonial' => 'Testimonial details' ] as $type => $title ) {
		add_meta_box( 'gd_ct_' . $type, $title, function ( $post ) use ( $type ) {
			wp_nonce_field( 'gd_ct_save', 'gd_ct_nonce' );
			echo '<table class="form-table" role="presentation">';
			foreach ( gd_ct_fields( $type ) as $key => $field ) {
				[ $label, $kind ] = $field;
				$help = $field[2] ?? '';
				$v = get_post_meta( $post->ID, $key, true );
				$k = esc_attr( $key );
				echo '<tr><th scope="row"><label for="' . $k . '">' . esc_html( $label ) . '</label></th><td>';
				switch ( $kind ) {
					case 'textarea':
						echo '<textarea class="large-text" rows="4" id="' . $k . '" name="' . $k . '">' . esc_textarea( $v ) . '</textarea>';
						break;
					case 'checkbox':
						echo '<input type="checkbox" id="' . $k . '" name="' . $k . '" value="1" ' . checked( $v, '1', false ) . '>';
						break;
					case 'number':
						echo '<input type="number" min="1" max="5" id="' . $k . '" name="' . $k . '" value="' . esc_attr( $v ?: '5' ) . '">';
						break;
					case 'url':
						echo '<input type="url" class="large-text" id="' . $k . '" name="' . $k . '" value="' . esc_attr( $v ) . '" placeholder="https://">';
						break;
					case 'testimonial':
						echo '<select id="' . $k . '" name="' . $k . '"><option value="">— none —</option>';
						foreach ( get_posts( [ 'post_type' => 'testimonial', 'numberposts' => -1, 'orderby' => 'menu_order title', 'order' => 'ASC' ] ) as $t ) {
							echo '<option value="' . (int) $t->ID . '" ' . selected( (int) $v, $t->ID, false ) . '>' . esc_html( $t->post_title ) . '</option>';
						}
						echo '</select>';
						break;
					case 'gallery':
						echo '<div class="gd-gallery" data-target="' . $k . '"><input type="hidden" id="' . $k . '" name="' . $k . '" value="' . esc_attr( $v ) . '"><ul class="gd-gallery-list">';
						foreach ( array_filter( array_map( 'absint', explode( ',', (string) $v ) ) ) as $id ) {
							echo '<li>' . wp_get_attachment_image( $id, 'thumbnail' ) . '</li>';
						}
						echo '</ul><button type="button" class="button gd-gallery-pick">Choose images</button> <button type="button" class="button-link gd-gallery-clear">Clear</button></div>';
						break;
					default:
						echo '<input type="text" class="regular-text" id="' . $k . '" name="' . $k . '" value="' . esc_attr( $v ) . '">';
				}
				if ( $help ) {
					echo '<p class="description">' . esc_html( $help ) . '</p>';
				}
				echo '</td></tr>';
			}
			echo '</table>';
		}, $type, 'normal', 'high' );
	}
} );

/* gallery field: the WordPress media library picker (multiple, re-orderable in the "Edit gallery" view) */
add_action( 'admin_enqueue_scripts', function ( $hook ) {
	$screen = get_current_screen();
	if ( ! $screen || 'portfolio' !== $screen->post_type || ! in_array( $hook, [ 'post.php', 'post-new.php' ], true ) ) {
		return;
	}
	wp_enqueue_media();
	wp_add_inline_style( 'wp-admin', '.gd-gallery-list{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px}.gd-gallery-list li{margin:0}.gd-gallery-list img{width:72px;height:72px;object-fit:cover;border-radius:4px;display:block}.gd-gallery-list li:first-child img{outline:2px solid #2271b1}' );
	wp_add_inline_script( 'media-editor', <<<'JS'
jQuery(function ($) {
	$(document).on('click', '.gd-gallery-pick', function () {
		var box = $(this).closest('.gd-gallery'), input = box.find('input'), ids = input.val() ? input.val().split(',').map(Number) : [];
		var frame = wp.media({ title: 'Project gallery (first image = cover)', multiple: 'add', library: { type: 'image' }, button: { text: 'Use these images' } });
		frame.on('open', function () { var sel = frame.state().get('selection'); ids.forEach(function (id) { var a = wp.media.attachment(id); a.fetch(); sel.add(a); }); });
		frame.on('select', function () {
			var list = box.find('.gd-gallery-list').empty(), out = [];
			frame.state().get('selection').each(function (a) { out.push(a.id); var s = a.attributes.sizes || {}; list.append($('<li>').append($('<img>').attr('src', (s.thumbnail || s.full || a.attributes).url))); });
			input.val(out.join(','));
		});
		frame.open();
	});
	$(document).on('click', '.gd-gallery-clear', function () { var box = $(this).closest('.gd-gallery'); box.find('input').val(''); box.find('.gd-gallery-list').empty(); });
});
JS
	);
} );

add_action( 'save_post', function ( $post_id, $post ) {
	if ( ! in_array( $post->post_type, [ 'portfolio', 'testimonial' ], true ) || wp_is_post_revision( $post_id ) ) {
		return;
	}
	if ( isset( $_POST['gd_ct_nonce'] ) && wp_verify_nonce( sanitize_key( $_POST['gd_ct_nonce'] ), 'gd_ct_save' ) && current_user_can( 'edit_post', $post_id ) ) {
		foreach ( gd_ct_fields( $post->post_type ) as $key => [ , $kind ] ) {
			if ( 'checkbox' === $kind ) {
				update_post_meta( $post_id, $key, isset( $_POST[ $key ] ) ? '1' : '0' );
				continue;
			}
			if ( ! isset( $_POST[ $key ] ) ) {
				continue;
			}
			$raw = wp_unslash( $_POST[ $key ] );
			switch ( $kind ) {
				case 'textarea':    $val = sanitize_textarea_field( $raw ); break;
				case 'url':         $val = esc_url_raw( trim( $raw ) ); break;
				case 'testimonial': $val = absint( $raw ) ? (string) absint( $raw ) : ''; break;
				case 'gallery':     $val = implode( ',', array_filter( array_map( 'absint', explode( ',', $raw ) ) ) ); break;
				default:            $val = sanitize_text_field( $raw );
			}
			update_post_meta( $post_id, $key, $val ); // always stored (even empty) so Elementor display conditions can test "is empty"
		}
	}
	/* testimonial avatar initials come from the name ("Dr. Jane Smith" → "JS") */
	if ( 'testimonial' === $post->post_type ) {
		$words = array_slice( preg_split( '/\s+/', trim( preg_replace( '/^(Dr|Mr|Mrs|Ms)\.?\s+/i', '', $post->post_title ) ) ), 0, 2 );
		update_post_meta( $post_id, 'gd_initials', strtoupper( implode( '', array_map( fn( $w ) => mb_substr( $w, 0, 1 ), array_filter( $words ) ) ) ) );
	}
}, 10, 2 );

/* catalogue entries (not a full case study) get "gd-lite": the project page shows their cover whole on a light card */
add_filter( 'post_class', function ( $classes, $class, $post_id ) {
	if ( 'portfolio' === get_post_type( $post_id ) && '1' !== get_post_meta( $post_id, 'gd_case', true ) ) {
		$classes[] = 'gd-lite';
	}
	return $classes;
}, 10, 3 );

/* admin list: show the client / role next to the title */
add_filter( 'manage_portfolio_posts_columns', fn( $c ) => array_slice( $c, 0, 2, true ) + [ 'gd_client' => 'Client' ] + array_slice( $c, 2, null, true ) );
add_action( 'manage_portfolio_posts_custom_column', function ( $col, $id ) { if ( 'gd_client' === $col ) { echo esc_html( get_post_meta( $id, 'gd_client', true ) ); } }, 10, 2 );
add_filter( 'manage_testimonial_posts_columns', fn( $c ) => array_slice( $c, 0, 2, true ) + [ 'gd_role' => 'Role' ] + array_slice( $c, 2, null, true ) );
add_action( 'manage_testimonial_posts_custom_column', function ( $col, $id ) { if ( 'gd_role' === $col ) { echo esc_html( get_post_meta( $id, 'gd_role', true ) ); } }, 10, 2 );

/* the testimonial quote is shown through Elementor's Post Excerpt tag ("apply to post content"):
   never shorten a testimonial to the default 55-word excerpt */
add_filter( 'excerpt_length', fn( $len ) => 'testimonial' === get_post_type() ? 500 : $len, 99 );
