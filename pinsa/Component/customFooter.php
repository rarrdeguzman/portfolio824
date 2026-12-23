<!-- customFooter -->
<?php
// Add confirmed details here. Empty fields show sample content only on localhost.
$prc_email = '';
$prc_phone = '';
$prc_days  = '';
$prc_hours = '';
$prc_terms = '';

// Paste official profile URLs here in display order.
$prc_profiles = array(
    'Facebook'  => '',
    'Instagram' => '',
    'LinkedIn'  => '',
);

$prc_local = in_array(wp_parse_url(home_url(), PHP_URL_HOST), array('localhost', '127.0.0.1', '[::1]'), true);
$prc_social = array_filter($prc_profiles);

// On localhost, use platform homepages for any missing profiles.
if ($prc_local) {
    $prc_social = array_replace(
        array(
            'Facebook'  => 'https://www.facebook.com/',
            'Instagram' => 'https://www.instagram.com/',
            'LinkedIn'  => 'https://www.linkedin.com/',
        ),
        $prc_social
    );
}

$prc_preview = $prc_local && (! $prc_email || ! $prc_phone || ! $prc_days || ! $prc_hours || in_array('', $prc_profiles, true));
// Font Awesome Free by Fonticons, Inc. https://fontawesome.com/ — CC BY 4.0 https://creativecommons.org/licenses/by/4.0/
$prc_icons = array(
    'Instagram' => '<svg aria-hidden="true" width="20" height="20" fill="currentColor" viewBox="0 0 448 512"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg>',
    'Facebook' => '<svg aria-hidden="true" width="20" height="20" fill="currentColor" viewBox="0 0 320 512"><path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z"/></svg>',
    'LinkedIn' => '<svg aria-hidden="true" width="20" height="20" fill="currentColor" viewBox="0 0 448 512"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/></svg>',
);
?>
<footer class="pinsa-footer" aria-label="Pinsa Romana Canada">
    <div class="prc-footer-grid<?php echo $prc_social ? '' : ' prc-footer-compact'; ?>">
        <div class="prc-footer-brand">
            <a href="<?php echo esc_url(home_url('/')); ?>">
                <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/Pinsa-Logo.png'); ?>"
                    width="96" height="96" alt="Pinsa Romana Canada home" loading="lazy">
            </a>
            <p>Roman-style pinsa for restaurants, retailers and private labels</p>
        </div>

        <div>
            <h2>Get in touch</h2>
            <address>
                125 Colonnade Rd. S.<br>
                Ottawa, ON K2E 7L9
                <?php if ($prc_email) : ?>
                    <br><a href="mailto:<?php echo esc_attr(sanitize_email($prc_email)); ?>"><?php echo esc_html($prc_email); ?></a>
                <?php elseif ($prc_local) : ?>
                    <br>sales@pinsa.example
                <?php endif; ?>
                <?php if ($prc_phone) : ?>
                    <br><a href="tel:<?php echo esc_attr(preg_replace('/[^0-9+]/', '', $prc_phone)); ?>"><?php echo esc_html($prc_phone); ?></a>
                <?php elseif ($prc_local) : ?>
                    <br>613-555-0142
                <?php endif; ?>
            </address>
        </div>

        <div>
            <?php if ($prc_local || ($prc_days && $prc_hours)) : ?>
                <h2>Sales office hours</h2>
                <p><?php echo esc_html($prc_days ?: 'Monday – Friday'); ?><br>
                    <?php echo esc_html($prc_hours ?: '9 AM – 5 PM ET'); ?></p>
            <?php else : ?>
                <h2>Sales enquiries</h2>
                <a href="#contact">Contact our sales team</a>
            <?php endif; ?>
        </div>

        <?php if ($prc_social) : ?>
            <div>
                <h2>Follow us</h2>
                <div class="prc-footer-social">
                    <?php foreach ($prc_social as $prc_network => $prc_url) : ?>
                        <a href="<?php echo esc_url($prc_url); ?>"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="<?php echo esc_attr($prc_network . ' (opens in a new tab)'); ?>">
                            <?php echo $prc_icons[$prc_network]; // Static SVGs defined above. 
                            ?>
                        </a>
                    <?php endforeach; ?>
                </div>
            </div>
        <?php endif; ?>
    </div>

    <div class="prc-footer-bottom">
        <small>&copy; <?php echo esc_html(current_time('Y')); ?> Pinsa Romana Canada Inc.</small>
        <a href="https://pinsaromanacanada.ca/privacy-policy/">Privacy Policy</a>
        <?php if ($prc_terms) : ?>
            <a href="<?php echo esc_url($prc_terms); ?>">Terms of Use</a>
        <?php elseif ($prc_local) : ?>
            <span>Terms of Use</span>
        <?php endif; ?>
        <a class="prc-footer-top" href="#">Back to top <span aria-hidden="true">↑</span></a>
    </div>
    <?php if ($prc_preview) : ?>
        <small class="prc-footer-note">Local preview · Missing contact details and hours use samples. Missing social links open platform homepages.</small>
    <?php endif; ?>
</footer>