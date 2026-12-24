<?php
defined( 'ABSPATH' ) || exit;

require_once get_template_directory() . '/Component/contact-handler.php';

// Load the reset before theme styles and GSAP before the component scripts.
function pinsa_assets() {
    $dir = get_template_directory();
    $uri = get_template_directory_uri();

    wp_enqueue_style(
        'pinsa-reset',
        $uri . '/assets/css/reset.css',
        array(),
        filemtime( $dir . '/assets/css/reset.css' )
    );

    wp_enqueue_style(
        'pinsa-style',
        get_stylesheet_uri(),
        array( 'pinsa-reset' ),
        filemtime( get_stylesheet_directory() . '/style.css' )
    );

    wp_enqueue_script(
        'prc-gsap',
        $uri . '/assets/js/gsap.min.js',
        array(),
        '3.13.0',
        true
    );

    wp_enqueue_script(
        'pinsa-script',
        $uri . '/assets/js/main.js',
        array( 'prc-gsap' ),
        filemtime( $dir . '/assets/js/main.js' ),
        true
    );
}
add_action( 'wp_enqueue_scripts', 'pinsa_assets' );

// Render component markup, including any WordPress blocks it contains.
function pinsa_component( $name ) {
    ob_start();
    get_template_part( 'Component/' . $name );
    $content = ob_get_clean();

    echo has_blocks( $content ) ? do_blocks( $content ) : $content;
}

// Preserve local mail testing without changing production mail settings.
function pinsa_local_mail_from( $email ) {
    if ( 'localhost' === wp_parse_url( home_url(), PHP_URL_HOST ) ) {
        return get_option( 'admin_email' );
    }

    return $email;
}
add_filter( 'wp_mail_from', 'pinsa_local_mail_from' );

function pinsa_local_mail_error( $error ) {
    if ( 'localhost' === wp_parse_url( home_url(), PHP_URL_HOST ) && current_user_can( 'manage_options' ) ) {
        wp_die( esc_html( $error->get_error_message() ) );
    }
}
add_action( 'wp_mail_failed', 'pinsa_local_mail_error' );
