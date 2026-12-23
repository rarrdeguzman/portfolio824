<?php

// Contact Form Handler
require_once get_template_directory() . '/Component/contact-handler.php';

// Load CSS and JavaScript
function pinsa_assets()
{
    // CSS Reset
    wp_enqueue_style(
        'pinsa-reset',
        get_template_directory_uri() . '/assets/css/reset.css'
    );

    // Main CSS
    wp_enqueue_style(
        'pinsa-style',
        get_stylesheet_uri(),
        array('pinsa-reset'),
        filemtime(get_stylesheet_directory() . '/style.css')
    );

    // Local GSAP for the hero title.
    wp_enqueue_script(
        'prc-gsap',
        get_template_directory_uri() . '/assets/js/gsap.min.js',
        array(),
        '3.13.0',
        true
    );

    wp_enqueue_script(
        'pinsa-script',
        get_template_directory_uri() . '/assets/js/main.js',
        array('prc-gsap'),
        filemtime(get_template_directory() . '/assets/js/main.js'),
        true
    );
}

add_action('wp_enqueue_scripts', 'pinsa_assets');

// Component Loader
function pinsa_component($name)
{
    ob_start();

    get_template_part('Component/' . $name);

    $content = ob_get_clean();

    if (has_blocks($content)) {
        echo do_blocks($content);
    } else {
        echo $content;
    }
}

// Fix sender email for localhost testing
add_filter('wp_mail_from', function ($email) {
    if (wp_parse_url(home_url(), PHP_URL_HOST) === 'localhost') {
        return get_option('admin_email');
    }

    return $email;
});

// Temporary email debugging for localhost only
add_action('wp_mail_failed', function ($error) {
    if (
        wp_parse_url(home_url(), PHP_URL_HOST) === 'localhost'
        && current_user_can('manage_options')
    ) {
        wp_die(esc_html($error->get_error_message()));
    }
});
