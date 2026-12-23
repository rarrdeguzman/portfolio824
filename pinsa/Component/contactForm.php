<!-- contactForm -->
<?php
defined('ABSPATH') || exit;
$prc_status = isset($_GET['prc_enquiry']) && is_string($_GET['prc_enquiry'])
    ? sanitize_key(wp_unslash($_GET['prc_enquiry'])) : '';
$prc_messages = array(
    'sent'    => 'Thank you. Your inquiry has been sent.',
    'invalid' => 'Please complete all four fields and enter a valid email address.',
    'expired' => 'This form has expired. Refresh the page and try again.',
    'failed'  => 'We could not send your inquiry. Please try again later.',
);
?>
<section class="pinsa-contact" id="contact" aria-labelledby="prc-contact-title">
    <div class="pinsa-contact-inner">
        <div class="pinsa-contact-copy">
            <h2 id="prc-contact-title">Let’s grow your business</h2>
            <p>Whether you’re expanding your menu, launching a private label or developing a custom product, our team can help bring your vision to life.</p>
            <p>Tell us about your business, product requirements and expected volume. We’ll help you explore the right pinsa solution for your market.</p>
        </div>
        <form class="pinsa-contact-form" method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>" aria-labelledby="prc-contact-title">
            <input type="hidden" name="action" value="prc_sales_enquiry">
            <?php wp_nonce_field('prc_sales_enquiry', 'prc_token', false); ?>
            <?php if (isset($prc_messages[$prc_status])) : ?>
                <p class="pinsa-contact-status" role="status"><?php echo esc_html($prc_messages[$prc_status]); ?></p>
            <?php endif; ?>
            <label>Name
                <input type="text" name="prc_name" autocomplete="name" maxlength="120" required>
            </label>
            <label>Work email
                <input type="email" name="prc_email" autocomplete="email" maxlength="254" required>
            </label>
            <label>Company
                <input type="text" name="prc_company" autocomplete="organization" maxlength="160" required>
            </label>
            <label>Project details
                <textarea name="prc_details" rows="4" maxlength="4000" required></textarea>
            </label>
            <div hidden><label>Leave blank<input type="text" name="prc_extra" tabindex="-1" autocomplete="off"></label></div>
            <button type="submit">Send Inquiry</button>
        </form>
    </div>
</section>