<?php
/**
 * Plugin Name: Generate Design – Form tweaks
 * Description: Gravity Forms submit buttons get the design's arrow icon and a loading spinner.
 * Version:     1.0.0
 */

defined( 'ABSPATH' ) || exit;

/* <button …>Send enquiry</button> → <button …><span>Send enquiry</span><svg arrow/><span spinner/></button>
   (only the inside changes, so every attribute Gravity Forms adds for AJAX submission stays) */
add_filter( 'gform_submit_button', function ( $button ) {
	if ( ! preg_match( '#^(\s*<button[^>]*>)(.*?)(</button>\s*)$#s', $button, $m ) ) {
		return $button;
	}
	$arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
	return $m[1] . '<span class="gd-send-label">' . trim( $m[2] ) . '</span>' . $arrow . '<span class="gd-send-spinner" aria-hidden="true"></span>' . $m[3];
} );
