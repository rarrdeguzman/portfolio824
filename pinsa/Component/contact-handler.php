<?php
defined( 'ABSPATH' ) || exit;

add_action( 'admin_post_prc_sales_enquiry', 'prc_handle_sales_enquiry' );
add_action( 'admin_post_nopriv_prc_sales_enquiry', 'prc_handle_sales_enquiry' );

function prc_enquiry_return( $status ) {
    wp_safe_redirect( add_query_arg( 'prc_enquiry', $status, home_url( '/' ) ) . '#contact', 303 );
    exit;
}

function prc_handle_sales_enquiry() {
    if ( ! isset( $_POST['prc_token'] ) || ! is_string( $_POST['prc_token'] )
        || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['prc_token'] ) ), 'prc_sales_enquiry' ) ) {
        prc_enquiry_return( 'expired' );
    }
    if ( ! empty( $_POST['prc_extra'] ) ) {
        prc_enquiry_return( 'invalid' );
    }
    $fields = array();
    foreach ( array( 'prc_name' => 120, 'prc_email' => 254, 'prc_company' => 160, 'prc_details' => 4000 ) as $key => $limit ) {
        if ( ! isset( $_POST[ $key ] ) || ! is_string( $_POST[ $key ] ) ) {
            prc_enquiry_return( 'invalid' );
        }
        $raw = trim( wp_unslash( $_POST[ $key ] ) );
        if ( 'prc_email' === $key && ( preg_match( '/[\\r\\n]/', $raw ) || ! is_email( $raw ) ) ) {
            prc_enquiry_return( 'invalid' );
        }
        $value = 'prc_details' === $key ? sanitize_textarea_field( $raw ) : sanitize_text_field( $raw );
        if ( '' === $value || preg_match_all( '/./us', $value ) > $limit ) {
            prc_enquiry_return( 'invalid' );
        }
        $fields[ $key ] = $value;
    }

    // Replace get_option( 'admin_email' ) with a quoted sales address if needed.
    $recipient = get_option( 'admin_email' );
    $body = "Name: " . $fields['prc_name'] . "\nWork email: " . $fields['prc_email']
        . "\nCompany: " . $fields['prc_company'] . "\n\nProject details:\n" . $fields['prc_details'];
    $sent = wp_mail( $recipient, 'Pinsa Romana Canada | Sales enquiry', $body,
        array( 'Reply-To: ' . sanitize_email( $fields['prc_email'] ) ) );
    prc_enquiry_return( $sent ? 'sent' : 'failed' );
}
