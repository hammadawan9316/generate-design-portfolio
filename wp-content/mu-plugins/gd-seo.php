<?php
/**
 * Plugin Name: Generate Design — SEO
 * Description: Technical SEO for the Generate Design site: SEO title / meta description / noindex per page and project,
 *              Open Graph + Twitter cards, Schema.org JSON-LD (agency, website, breadcrumbs, projects), a clean XML sitemap,
 *              redirects for thin archives, and comments switched off. Stands down automatically if Yoast, Rank Math or
 *              SEOPress is activated, so nothing is output twice.
 * Version: 1.0.0
 */

defined( 'ABSPATH' ) || exit;

/* ------------------------------------------------------------------
 * Studio details used by the structured data. Edit here if they change.
 * ------------------------------------------------------------------ */
function gd_seo_business() {
	return [
		'name'      => 'Generate Design',
		'legal'     => 'Generate Design',
		'phone'     => '+1-919-845-6310',
		'street'    => '8311 Six Forks Rd., Suite 201',
		'city'      => 'Raleigh',
		'region'    => 'NC',
		'zip'       => '27615',
		'country'   => 'US',
		'founded'   => '1998',
		'lat'       => 35.8812,
		'lng'       => -78.6417,
		'maps'      => 'https://www.google.com/maps/search/?api=1&query=8311%20Six%20Forks%20Rd%20Suite%20201%20Raleigh%20NC%2027615',
		'sameAs'    => [ 'https://generatedesign.com/' ],
		'services'  => [ 'Branding', 'Logo design', 'Packaging design', 'Web design', 'Print design', 'Environmental design', 'Digital advertising', 'Illustration', 'App development', 'Marketing' ],
	];
}

/* post types that get the SEO box and are indexable */
function gd_seo_types() { return [ 'page', 'post', 'portfolio' ]; }

/* a dedicated SEO plugin takes over everything below except markup fixes */
function gd_seo_off() {
	return defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || defined( 'SEOPRESS_VERSION' ) || class_exists( 'AIOSEO\\Plugin\\AIOSEO' );
}

/* ==================================================================
 * Markup fixes (always on)
 * ================================================================== */

/* Flip Box uses one title tag for both faces, which repeats every discipline as an H3.
   Keep the heading on the front face only; the back face title becomes a div (same look). */
add_filter( 'elementor/widget/render_content', function ( $html, $widget ) {
	if ( 'flip-box' !== $widget->get_name() ) { return $html; }
	return preg_replace_callback( '#(<div class="[^"]*elementor-flip-box__back.*)#s', function ( $m ) {
		return preg_replace( '#<(h[1-6])(\s+class="elementor-flip-box__layer__title"[^>]*)>(.*?)</\1>#s', '<div$2>$3</div>', $m[1], 1 );
	}, $html, 1 );
}, 10, 2 );

/* ==================================================================
 * Everything else only when no SEO plugin is active
 * ================================================================== */
add_action( 'plugins_loaded', function () {
	if ( gd_seo_off() ) { return; }

	/* ---------- SEO box on pages, posts and projects ---------- */
	add_action( 'add_meta_boxes', function () {
		add_meta_box( 'gd_seo', 'SEO', 'gd_seo_box', gd_seo_types(), 'normal', 'low' );
	} );
	add_action( 'save_post', function ( $post_id ) {
		if ( ! isset( $_POST['gd_seo_nonce'] ) || ! wp_verify_nonce( $_POST['gd_seo_nonce'], 'gd_seo' ) ) { return; }
		if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) { return; }
		if ( ! current_user_can( 'edit_post', $post_id ) ) { return; }
		update_post_meta( $post_id, 'gd_seo_title', sanitize_text_field( wp_unslash( $_POST['gd_seo_title'] ?? '' ) ) );
		update_post_meta( $post_id, 'gd_seo_desc', sanitize_textarea_field( wp_unslash( $_POST['gd_seo_desc'] ?? '' ) ) );
		update_post_meta( $post_id, 'gd_seo_noindex', empty( $_POST['gd_seo_noindex'] ) ? '' : '1' );
	} );

	/* ---------- <title> ---------- */
	add_filter( 'pre_get_document_title', function ( $title ) {
		if ( is_singular( gd_seo_types() ) ) {
			$custom = trim( (string) get_post_meta( get_queried_object_id(), 'gd_seo_title', true ) );
			if ( $custom ) { return $custom; }
			if ( is_singular( 'portfolio' ) && function_exists( 'gd_project_text' ) ) {
				$kind = gd_project_primary_term( get_queried_object_id() )->name ?? '';
				return single_post_title( '', false ) . ( $kind ? " – $kind" : '' ) . ' | ' . get_bloginfo( 'name' );
			}
		}
		return $title;
	} );
	add_filter( 'document_title_separator', fn() => '|' );

	/* ---------- head tags ---------- */
	add_filter( 'hello_elementor_description_meta_tag', '__return_false' );  // replaced by the description below
	add_action( 'wp_head', 'gd_seo_head', 1 );

	/* noindex where asked (WordPress already noindexes search results) */
	add_filter( 'wp_robots', function ( $robots ) {
		if ( is_singular() && get_post_meta( get_queried_object_id(), 'gd_seo_noindex', true ) ) {
			$robots['noindex'] = true; $robots['follow'] = true;
		}
		if ( is_404() ) { $robots['noindex'] = true; }
		return $robots;
	} );

	/* ---------- XML sitemap: only real pages and projects ---------- */
	add_filter( 'wp_sitemaps_add_provider', fn( $provider, $name ) => 'users' === $name ? false : $provider, 10, 2 );
	add_filter( 'wp_sitemaps_taxonomies', fn( $tax ) => [] );   // discipline archives redirect to the filtered Work page
	add_filter( 'wp_sitemaps_post_types', fn( $types ) => array_intersect_key( $types, array_flip( gd_seo_types() ) ) );
	add_filter( 'wp_sitemaps_posts_query_args', function ( $args ) {
		$args['meta_query'] = [ 'relation' => 'OR',
			[ 'key' => 'gd_seo_noindex', 'compare' => 'NOT EXISTS' ],
			[ 'key' => 'gd_seo_noindex', 'value' => '1', 'compare' => '!=' ],
		];
		return $args;
	} );
	add_filter( 'wp_sitemaps_posts_entry', function ( $entry, $post ) {
		$entry['lastmod'] = get_post_modified_time( 'c', true, $post );
		return $entry;
	}, 10, 2 );

	/* ---------- thin / duplicate archives → the real page ---------- */
	add_action( 'template_redirect', function () {
		if ( is_author() ) { wp_safe_redirect( home_url( '/' ), 301 ); exit; }  // also stops username discovery
		if ( is_tax( 'discipline' ) && function_exists( 'gd_work_url' ) ) {
			wp_safe_redirect( gd_work_url( get_queried_object()->slug ), 301 ); exit;
		}
		if ( is_date() ) { wp_safe_redirect( home_url( '/' ), 301 ); exit; }
	} );

	/* ---------- no comments on this site ---------- */
	add_filter( 'comments_open', '__return_false', 20 );
	add_filter( 'pings_open', '__return_false', 20 );
	add_filter( 'comments_array', '__return_empty_array', 10 );
	add_filter( 'feed_links_show_comments_feed', '__return_false' );
	add_action( 'template_redirect', function () {
		if ( is_comment_feed() ) { wp_safe_redirect( home_url( '/' ), 301 ); exit; }
	}, 9 );
	add_action( 'admin_menu', fn() => remove_menu_page( 'edit-comments.php' ) );
	add_action( 'wp_before_admin_bar_render', function () { global $wp_admin_bar; $wp_admin_bar->remove_menu( 'comments' ); } );
	remove_action( 'wp_head', 'rsd_link' );
	remove_action( 'wp_head', 'wlwmanifest_link' );
	remove_action( 'wp_head', 'wp_generator' );
	remove_action( 'wp_head', 'wp_shortlink_wp_head' );
}, 20 );

/* ---------- meta box ---------- */
function gd_seo_box( $post ) {
	wp_nonce_field( 'gd_seo', 'gd_seo_nonce' );
	$t = get_post_meta( $post->ID, 'gd_seo_title', true );
	$d = get_post_meta( $post->ID, 'gd_seo_desc', true );
	$n = get_post_meta( $post->ID, 'gd_seo_noindex', true );
	$auto_d = gd_seo_description( $post->ID, true );
	?>
	<p><label for="gd_seo_title"><strong>SEO title</strong> <span class="description">(aim for 50–60 characters; leave empty for “<?php echo esc_html( $post->post_title ); ?> | <?php echo esc_html( get_bloginfo( 'name' ) ); ?>”)</span></label>
	<input type="text" class="widefat" id="gd_seo_title" name="gd_seo_title" value="<?php echo esc_attr( $t ); ?>" maxlength="70" oninput="this.nextElementSibling.textContent=this.value.length+' characters'"><span class="description"><?php echo strlen( $t ); ?> characters</span></p>
	<p><label for="gd_seo_desc"><strong>Meta description</strong> <span class="description">(aim for 140–160 characters; shown under the title in Google)</span></label>
	<textarea class="widefat" rows="3" id="gd_seo_desc" name="gd_seo_desc" maxlength="200" placeholder="<?php echo esc_attr( $auto_d ); ?>" oninput="this.nextElementSibling.textContent=this.value.length+' characters'"><?php echo esc_textarea( $d ); ?></textarea><span class="description"><?php echo strlen( $d ); ?> characters<?php echo $d ? '' : ' · empty: the excerpt is used'; ?></span></p>
	<p><label><input type="checkbox" name="gd_seo_noindex" value="1" <?php checked( $n, '1' ); ?>> Hide from search engines (noindex) and from the sitemap</label></p>
	<?php
}

/* ---------- helpers ---------- */
function gd_seo_description( $post_id = null, $auto_only = false ) {
	if ( is_front_page() && ! $post_id ) { $post_id = (int) get_option( 'page_on_front' ); }
	if ( ! $post_id ) { return get_bloginfo( 'description' ); }
	$custom = $auto_only ? '' : trim( (string) get_post_meta( $post_id, 'gd_seo_desc', true ) );
	if ( $custom ) { return $custom; }
	$text = trim( (string) get_post_field( 'post_excerpt', $post_id ) );
	if ( ! $text && 'portfolio' === get_post_type( $post_id ) ) { $text = (string) get_post_meta( $post_id, 'gd_challenge', true ); }
	if ( ! $text ) { $text = wp_strip_all_tags( strip_shortcodes( (string) get_post_field( 'post_content', $post_id ) ) ); }
	$text = trim( preg_replace( '/\s+/', ' ', $text ) );
	return mb_strlen( $text ) > 160 ? rtrim( mb_substr( $text, 0, 157 ), " ,.;:" ) . '…' : $text;
}

function gd_seo_image( $post_id = null ) {
	$id = 0;
	if ( $post_id && 'portfolio' === get_post_type( $post_id ) && function_exists( 'gd_project_gallery_ids' ) ) {
		$id = gd_project_gallery_ids( $post_id )[0] ?? 0;
	}
	if ( ! $id && $post_id ) { $id = (int) get_post_thumbnail_id( $post_id ); }
	if ( ! $id ) { $id = (int) get_option( 'gd_seo_default_image' ); }
	if ( ! $id ) { return null; }
	$src = wp_get_attachment_image_src( $id, 'large' );
	return $src ? [ 'url' => $src[0], 'w' => $src[1], 'h' => $src[2], 'alt' => get_post_meta( $id, '_wp_attachment_image_alt', true ) ] : null;
}

function gd_seo_head() {
	$b       = gd_seo_business();
	$site    = get_bloginfo( 'name' );
	$home    = home_url( '/' );
	$post_id = is_singular() ? get_queried_object_id() : ( is_front_page() ? (int) get_option( 'page_on_front' ) : 0 );
	$url     = $post_id ? get_permalink( $post_id ) : ( is_search() ? '' : home_url( add_query_arg( [] ) ) );
	$desc    = $post_id ? gd_seo_description( $post_id ) : '';
	$title   = wp_get_document_title();
	$img     = gd_seo_image( $post_id );
	$type    = is_singular( 'portfolio' ) || is_singular( 'post' ) ? 'article' : 'website';

	echo "\n<!-- Generate Design SEO -->\n";
	if ( $desc ) { printf( "<meta name=\"description\" content=\"%s\">\n", esc_attr( $desc ) ); }
	$og = [
		'og:locale' => str_replace( '-', '_', get_bloginfo( 'language' ) ), 'og:type' => $type, 'og:site_name' => $site,
		'og:title' => $title, 'og:description' => $desc, 'og:url' => $url,
		'og:image' => $img['url'] ?? '', 'og:image:width' => $img['w'] ?? '', 'og:image:height' => $img['h'] ?? '', 'og:image:alt' => $img['alt'] ?? '',
	];
	if ( 'article' === $type && $post_id ) { $og['article:modified_time'] = get_post_modified_time( 'c', true, $post_id ); }
	foreach ( array_filter( $og ) as $k => $v ) { printf( "<meta property=\"%s\" content=\"%s\">\n", esc_attr( $k ), esc_attr( $v ) ); }
	foreach ( array_filter( [ 'twitter:card' => 'summary_large_image', 'twitter:title' => $title, 'twitter:description' => $desc, 'twitter:image' => $img['url'] ?? '' ] ) as $k => $v ) {
		printf( "<meta name=\"%s\" content=\"%s\">\n", esc_attr( $k ), esc_attr( $v ) );
	}

	/* ---------- JSON-LD ---------- */
	$logo  = get_option( 'site_icon' ) ? wp_get_attachment_image_url( (int) get_option( 'site_icon' ), 'full' ) : '';
	$custom_logo = get_theme_mod( 'custom_logo' );
	if ( $custom_logo ) { $logo = wp_get_attachment_image_url( $custom_logo, 'full' ); }
	$org = array_filter( [
		'@type' => [ 'ProfessionalService', 'Organization' ], '@id' => $home . '#organization',
		'name' => $b['name'], 'url' => $home, 'logo' => $logo ?: null, 'image' => $img['url'] ?? $logo,
		'description' => 'Full-service creative branding agency in Raleigh, NC: branding, packaging, web, print, environmental design and marketing since 1998.',
		'telephone' => $b['phone'], 'foundingDate' => $b['founded'], 'priceRange' => '$$',
		'address' => [ '@type' => 'PostalAddress', 'streetAddress' => $b['street'], 'addressLocality' => $b['city'], 'addressRegion' => $b['region'], 'postalCode' => $b['zip'], 'addressCountry' => $b['country'] ],
		'geo' => [ '@type' => 'GeoCoordinates', 'latitude' => $b['lat'], 'longitude' => $b['lng'] ],
		'hasMap' => $b['maps'], 'areaServed' => [ '@type' => 'Country', 'name' => 'United States' ],
		'knowsAbout' => $b['services'], 'sameAs' => $b['sameAs'],
		'contactPoint' => [ '@type' => 'ContactPoint', 'telephone' => $b['phone'], 'contactType' => 'sales', 'areaServed' => 'US', 'availableLanguage' => 'English' ],
	] );
	$graph = [
		$org,
		[ '@type' => 'WebSite', '@id' => $home . '#website', 'url' => $home, 'name' => $site, 'publisher' => [ '@id' => $home . '#organization' ], 'inLanguage' => get_bloginfo( 'language' ),
			'potentialAction' => [ '@type' => 'SearchAction', 'target' => [ '@type' => 'EntryPoint', 'urlTemplate' => $home . '?s={search_term_string}' ], 'query-input' => 'required name=search_term_string' ] ],
	];
	if ( $post_id ) {
		$crumbs = [ [ 'Home', $home ] ];
		$page_type = 'WebPage';
		if ( is_singular( 'portfolio' ) ) {
			$work = get_page_by_path( 'work' );
			if ( $work ) { $crumbs[] = [ get_the_title( $work ), get_permalink( $work ) ]; }
		}
		if ( ! is_front_page() ) { $crumbs[] = [ get_the_title( $post_id ), $url ]; }
		$slug = get_post_field( 'post_name', $post_id );
		if ( 'about' === $slug ) { $page_type = 'AboutPage'; }
		if ( 'contact' === $slug ) { $page_type = 'ContactPage'; }
		if ( 'work' === $slug ) { $page_type = 'CollectionPage'; }
		$graph[] = array_filter( [
			'@type' => $page_type, '@id' => $url . '#webpage', 'url' => $url, 'name' => $title, 'description' => $desc,
			'isPartOf' => [ '@id' => $home . '#website' ], 'about' => is_front_page() || 'about' === $slug ? [ '@id' => $home . '#organization' ] : null,
			'primaryImageOfPage' => $img ? [ '@type' => 'ImageObject', 'url' => $img['url'] ] : null,
			'breadcrumb' => count( $crumbs ) > 1 ? [ '@id' => $url . '#breadcrumb' ] : null,
			'datePublished' => get_post_time( 'c', true, $post_id ), 'dateModified' => get_post_modified_time( 'c', true, $post_id ), 'inLanguage' => get_bloginfo( 'language' ),
		] );
		if ( count( $crumbs ) > 1 ) {
			$graph[] = [ '@type' => 'BreadcrumbList', '@id' => $url . '#breadcrumb', 'itemListElement' => array_map(
				fn( $c, $i ) => [ '@type' => 'ListItem', 'position' => $i + 1, 'name' => wp_strip_all_tags( $c[0] ), 'item' => $c[1] ], $crumbs, array_keys( $crumbs ) ) ];
		}
		if ( is_singular( 'portfolio' ) ) {
			$terms = get_the_terms( $post_id, 'discipline' );
			$imgs = function_exists( 'gd_project_gallery_ids' ) ? array_values( array_filter( array_map( fn( $i ) => wp_get_attachment_image_url( $i, 'large' ), array_slice( gd_project_gallery_ids( $post_id ), 0, 6 ) ) ) ) : [];
			$graph[] = array_filter( [
				'@type' => 'CreativeWork', '@id' => $url . '#project', 'name' => get_the_title( $post_id ), 'url' => $url, 'description' => $desc,
				'image' => $imgs ?: ( $img['url'] ?? null ), 'creator' => [ '@id' => $home . '#organization' ],
				'genre' => $terms && ! is_wp_error( $terms ) ? wp_list_pluck( $terms, 'name' ) : null,
				'sourceOrganization' => get_post_meta( $post_id, 'gd_client', true ) ? [ '@type' => 'Organization', 'name' => get_post_meta( $post_id, 'gd_client', true ) ] : null,
				'mainEntityOfPage' => [ '@id' => $url . '#webpage' ],
			] );
		}
	}
	printf( "<script type=\"application/ld+json\">%s</script>\n<!-- / Generate Design SEO -->\n", wp_json_encode( [ '@context' => 'https://schema.org', '@graph' => $graph ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) );
}
