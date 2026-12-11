<?php
/**
 * Plugin Name: Generate Design – Elementor Project Tags
 * Description: Dynamic Tags and Loop Grid queries for the single project template (Theme Builder → "GD Single Project").
 * Version:     1.0.0
 *
 * Dynamic Tags (group "Project", pick them from the dynamic-tag list of any widget):
 *   Project Text     lead / about text (excerpt, or a sentence built from discipline + client), fact labels and values,
 *                    live-site label and text, number of projects
 *   Project URL      Work page filtered to the project's main discipline, the live site / original page, the Work page
 *   Project Cover    first gallery image, else the featured image
 *   Project Gallery  the gallery images after the cover
 *
 * Loop Grid "Query ID"s:
 *   gd_prev / gd_next    the previous / next project in portfolio order (wraps around)
 *   gd_project_quote     the testimonial chosen in the project's "Quote" field
 */

defined( 'ABSPATH' ) || exit;

/* ---------- helpers ---------- */

function gd_project_gallery_ids( $post_id = null ) {
	$raw = (string) get_post_meta( $post_id ?: get_the_ID(), 'gd_gallery', true );
	return array_values( array_filter( array_map( 'absint', explode( ',', $raw ) ), fn( $id ) => $id && wp_attachment_is_image( $id ) ) );
}

/* the project's main discipline term: the one named in "Main discipline", else its first discipline */
function gd_project_primary_term( $post_id = null ) {
	$post_id = $post_id ?: get_the_ID();
	$terms = get_the_terms( $post_id, 'discipline' );
	if ( ! $terms || is_wp_error( $terms ) ) {
		return null;
	}
	$name = get_post_meta( $post_id, 'gd_primary', true );
	foreach ( $terms as $t ) {
		if ( $t->name === $name ) {
			return $t;
		}
	}
	return $terms[0];
}

/* Work page URL, optionally pre-filtered by a discipline: the Taxonomy Filter reads ?e-filter-{loop grid id}-discipline={slug} */
function gd_work_url( $slug = '' ) {
	$work = get_page_by_path( 'work' );
	if ( ! $work ) {
		return home_url( '/' );
	}
	$url = get_permalink( $work );
	if ( ! $slug ) {
		return $url;
	}
	$grid = wp_cache_get( 'gd_work_grid', 'gd' );
	if ( false === $grid ) {
		$grid = '';
		$find = function ( $els ) use ( &$find, &$grid ) {
			foreach ( (array) $els as $el ) {
				if ( 'taxonomy-filter' === ( $el['widgetType'] ?? '' ) && 'discipline' === ( $el['settings']['taxonomy'] ?? '' ) ) {
					$grid = $el['settings']['selected_element'] ?? '';
					return;
				}
				$find( $el['elements'] ?? [] );
			}
		};
		$find( json_decode( (string) get_post_meta( $work->ID, '_elementor_data', true ), true ) );
		wp_cache_set( 'gd_work_grid', $grid, 'gd' );
	}
	return $grid ? add_query_arg( "e-filter-$grid-discipline", $slug, $url ) : $url;
}

function gd_project_text( $field, $post_id = null ) {
	$post_id  = $post_id ?: get_the_ID();
	$m        = fn( $k ) => trim( (string) get_post_meta( $post_id, $k, true ) );
	$excerpt  = trim( (string) get_post_field( 'post_excerpt', $post_id ) );
	$primary  = $m( 'gd_primary' ) ?: ( gd_project_primary_term( $post_id )->name ?? 'Design' );
	$client   = $m( 'gd_client' );
	$terms    = get_the_terms( $post_id, 'discipline' );
	$discs    = $terms && ! is_wp_error( $terms ) ? implode( ', ', wp_list_pluck( $terms, 'name' ) ) : $primary;
	switch ( $field ) {
		case 'lead':          return $excerpt ?: "$primary for $client, designed by Generate Design.";
		case 'about':         return $excerpt ?: 'A ' . strtolower( $primary ) . " project for $client. See the full piece on the Generate Design website.";
		case 'fact_label':    return $m( 'gd_industry' ) ? 'Industry' : 'Discipline';
		case 'fact_value':    return $m( 'gd_industry' ) ?: $discs;
		case 'disciplines':   return $discs;
		case 'link_label':    return $m( 'gd_link' ) ? 'Live site' : 'Original';
		case 'link_text':     return ( $m( 'gd_link' ) ? untrailingslashit( preg_replace( '#^https?://(www\.)?#', '', $m( 'gd_link' ) ) ) : 'generatedesign.com' ) . ' ↗';
		case 'project_count': return (string) wp_count_posts( 'portfolio' )->publish;
	}
	return '';
}

/* ---------- dynamic tags ---------- */

add_action( 'elementor/dynamic_tags/register', function ( $tags ) {
	$tags->register_group( 'gd-project', [ 'title' => 'Project' ] );

	if ( ! class_exists( 'GD_Tag_Project_Text' ) ) {
		class GD_Tag_Project_Text extends \Elementor\Core\DynamicTags\Tag {
			public function get_name() { return 'gd-project-text'; }
			public function get_title() { return 'Project Text'; }
			public function get_group() { return 'gd-project'; }
			public function get_categories() { return [ \Elementor\Modules\DynamicTags\Module::TEXT_CATEGORY ]; }
			protected function register_controls() {
				$this->add_control( 'field', [
					'label' => 'Field', 'type' => \Elementor\Controls_Manager::SELECT, 'default' => 'lead',
					'options' => [
						'lead' => 'Lead (excerpt or discipline + client)', 'about' => 'About text (excerpt or short description)',
						'fact_label' => 'Fact label (Industry / Discipline)', 'fact_value' => 'Fact value (industry or disciplines)', 'disciplines' => 'All disciplines',
						'link_label' => 'Link label (Live site / Original)', 'link_text' => 'Link text (domain ↗)', 'project_count' => 'Number of projects',
					],
				] );
			}
			public function render() { echo esc_html( gd_project_text( $this->get_settings( 'field' ) ) ); }
		}

		class GD_Tag_Project_URL extends \Elementor\Core\DynamicTags\Data_Tag {
			public function get_name() { return 'gd-project-url'; }
			public function get_title() { return 'Project URL'; }
			public function get_group() { return 'gd-project'; }
			public function get_categories() { return [ \Elementor\Modules\DynamicTags\Module::URL_CATEGORY ]; }
			protected function register_controls() {
				$this->add_control( 'field', [
					'label' => 'Link to', 'type' => \Elementor\Controls_Manager::SELECT, 'default' => 'discipline',
					'options' => [ 'discipline' => 'Work page, filtered to the main discipline', 'site' => 'Live site, else original page', 'work' => 'Work page' ],
				] );
			}
			public function get_value( array $options = [] ) {
				switch ( $this->get_settings( 'field' ) ) {
					case 'site':
						$id = get_the_ID();
						return get_post_meta( $id, 'gd_link', true ) ?: ( get_post_meta( $id, 'gd_source', true ) ?: 'https://generatedesign.com/' );
					case 'work':
						return gd_work_url();
				}
				return gd_work_url( gd_project_primary_term()->slug ?? '' );
			}
		}

		class GD_Tag_Project_Cover extends \Elementor\Core\DynamicTags\Data_Tag {
			public function get_name() { return 'gd-project-cover'; }
			public function get_title() { return 'Project Cover'; }
			public function get_group() { return 'gd-project'; }
			public function get_categories() { return [ \Elementor\Modules\DynamicTags\Module::IMAGE_CATEGORY ]; }
			public function get_value( array $options = [] ) {
				$id = gd_project_gallery_ids()[0] ?? get_post_thumbnail_id();
				return $id ? [ 'id' => $id, 'url' => wp_get_attachment_image_url( $id, 'full' ) ] : [ 'id' => '', 'url' => '' ];
			}
		}

		class GD_Tag_Project_Gallery extends \Elementor\Core\DynamicTags\Data_Tag {
			public function get_name() { return 'gd-project-gallery'; }
			public function get_title() { return 'Project Gallery'; }
			public function get_group() { return 'gd-project'; }
			public function get_categories() { return [ \Elementor\Modules\DynamicTags\Module::GALLERY_CATEGORY ]; }
			protected function register_controls() {
				$this->add_control( 'skip_cover', [ 'label' => 'Leave out the cover (first) image', 'type' => \Elementor\Controls_Manager::SWITCHER, 'default' => 'yes' ] );
			}
			public function get_value( array $options = [] ) {
				$ids = gd_project_gallery_ids();
				if ( 'yes' === $this->get_settings( 'skip_cover' ) ) {
					$ids = array_slice( $ids, 1 );
				}
				return array_map( fn( $id ) => [ 'id' => $id ], $ids );
			}
		}
	}

	foreach ( [ 'GD_Tag_Project_Text', 'GD_Tag_Project_URL', 'GD_Tag_Project_Cover', 'GD_Tag_Project_Gallery' ] as $class ) {
		$tags->register( new $class() );
	}
} );

/* ---------- Loop Grid queries (Query ID) ---------- */

function gd_current_project_id() {
	$id = get_queried_object_id();
	return $id && 'portfolio' === get_post_type( $id ) ? $id : 0;
}

foreach ( [ 'gd_prev' => -1, 'gd_next' => 1 ] as $query_id => $step ) {
	add_action( "elementor/query/$query_id", function ( $query ) use ( $step ) {
		global $wpdb;
		// read the order straight from the table: a WP_Query here would re-enter this same query hook (pre_get_posts) forever
		$ids = array_map( 'intval', $wpdb->get_col( "SELECT ID FROM {$wpdb->posts} WHERE post_type = 'portfolio' AND post_status = 'publish' ORDER BY menu_order ASC, post_title ASC" ) );
		$i   = array_search( gd_current_project_id(), $ids, true );
		$pick = ( false === $i || count( $ids ) < 2 ) ? 0 : $ids[ ( $i + $step + count( $ids ) ) % count( $ids ) ];
		$query->set( 'post_type', 'portfolio' );
		$query->set( 'post__in', [ $pick ] );
		$query->set( 'orderby', 'post__in' );
		$query->set( 'posts_per_page', 1 );
		$query->set( 'ignore_sticky_posts', true );
	} );
}

add_action( 'elementor/query/gd_project_quote', function ( $query ) {
	$tid = absint( get_post_meta( gd_current_project_id(), 'gd_testimonial', true ) );
	$query->set( 'post_type', 'testimonial' );
	$query->set( 'post__in', [ $tid ] ); // 0 → nothing found; the section is hidden by its display condition anyway
	$query->set( 'posts_per_page', 1 );
} );
