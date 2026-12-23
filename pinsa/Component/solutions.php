<style>
#solutions .prc-menu {
    max-width: var(--prc-content-width, 1200px);
    margin: auto;
    text-align: left;
    position: relative;
}
#solutions .prc-menu h2 {
    line-height: 1.06;
    letter-spacing: .055em;
}
#solutions .prc-menu h2::after {
    position: static;
    display: block;
    margin: 18px 0;
}
#solutions .prc-menu p {
    font-size: var(--prc-type-lead, 1.125rem);
    max-width: 44ch;
}
#solutions .prc-menu ul {
    list-style: none;
    margin: clamp(28px, 3.3vw, 52px) 0 0;
    padding: 0;
    border-top: 1px solid #aaa795;
}
#solutions .prc-menu li {
    margin: 0;
    padding: 0;
    border-bottom: 1px solid #aaa795;
}
#solutions .prc-menu a {
    display: grid;
    grid-template-columns: clamp(58px, 16vw, 105px) 1fr auto;
    align-items: center;
    gap: clamp(10px, 2vw, 22px);
    padding: 16px 0;
    color: var(--prc-copy, #51524f);
    font-size: var(--prc-type-body, 1rem);
    line-height: 1.3;
    text-decoration: none;
}
#solutions .prc-menu strong {
    display: block;
    font: 400 clamp(1.3rem, 2vw, 1.85rem)/1.12 var(--prc-display, sans-serif);
    letter-spacing: .05em;
    text-transform: uppercase;
    color: var(--prc-heading, #00453c);
    margin-bottom: 5px;
}
#solutions .prc-menu img {
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    pointer-events: none;
}
#solutions .prc-menu li:first-child img { object-position: 55% 50%; }
#solutions .prc-menu svg {
    width: clamp(19px, 2vw, 30px);
    color: #a96911;
    margin-right: 4px;
}
#solutions .prc-menu a:focus-visible {
    outline: 2px solid #00453c;
    outline-offset: 3px;
}
#solutions .prc-menu a:is(:hover,:focus-visible) svg { color: #00453c; }

/* Keep all three thumbnails on small screens and touch-only devices. */
@media (min-width: 850px) and (hover: hover) {
    #solutions .prc-menu {
        box-sizing: border-box;
        padding: clamp(20px, 3vw, 50px) 0;
    }
    #solutions .prc-menu > * { width: 47%; }
    #solutions .prc-menu h2 { font-size: clamp(2.5rem,4.4vw,3.875rem); }
    #solutions .prc-menu a {
        grid-template-columns: 1fr auto;
        padding-block: clamp(18px, 1.55vw, 26px);
    }
    #solutions .prc-menu img {
        position: absolute;
        inset: 0 0 0 auto;
        width: 46%;
        height: 100%;
        opacity: 0;
    }
    #solutions .prc-menu li:first-child img { opacity: 1; }
    #solutions .prc-menu ul:not(:hover) a:focus-visible img { opacity: 1; }
    #solutions .prc-menu a:hover img { opacity: 1; }
    @media (prefers-reduced-motion: no-preference) {
        #solutions .prc-menu img { transition: opacity .32s ease; }
    }
}
</style>

<section id="solutions" class="pinsa-services" aria-labelledby="pinsa-services-title">
    <div class="prc-menu">
        <h2 id="pinsa-services-title">Solutions for<br> your business</h2>
        <p>From restaurant kitchens to retail shelves, discover the right pinsa for your market</p>
        <ul>
            <li>
                <a href="#food-service">
                    <img src="<?php echo esc_url(get_theme_file_uri('assets/images/prc-food-service.webp')); ?>"
                     width="1800" height="1200" alt="" loading="lazy" decoding="async">
                    <span><strong>Food service</strong>Skip dough prep with frozen, par-baked crusts</span>
                    <svg aria-hidden="true" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.7">
                        <path class="prc-arrow-ring" pathLength="100" stroke-linecap="round"
                              stroke-width="1.45" d="M14 33 C2 33 -8 26 -8 13
                              C-8 0 4 -11 17 -10 C29 -9 36 1 35 14
                              C34 26 25 33 14 33 Z"/>
                        <path d="M1 12h25M16 2l10 10-10 10"/>
                    </svg>
                </a>
            </li>
            <li>
                <a href="#private-label">
                    <img src="<?php echo esc_url(get_theme_file_uri('assets/images/prc-private-label.webp')); ?>"
                     width="833" height="1250" alt="" loading="lazy" decoding="async">
                    <span><strong>Private label</strong>Sell Roman pinsa under your own brand</span>
                    <svg aria-hidden="true" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.7">
                        <path class="prc-arrow-ring" pathLength="100" stroke-linecap="round"
                              stroke-width="1.45" d="M14 33 C2 33 -8 26 -8 13
                              C-8 0 4 -11 17 -10 C29 -9 36 1 35 14
                              C34 26 25 33 14 33 Z"/>
                        <path d="M1 12h25M16 2l10 10-10 10"/>
                    </svg>
                </a>
            </li>
            <li>
                <a href="#contact">
                    <img src="<?php echo esc_url(get_theme_file_uri('assets/images/prc-custom-products.webp')); ?>"
                     width="1800" height="1246" alt="" loading="lazy" decoding="async">
                    <span><strong>Custom products</strong>Match your oven, volume and target price</span>
                    <svg aria-hidden="true" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.7">
                        <path class="prc-arrow-ring" pathLength="100" stroke-linecap="round"
                              stroke-width="1.45" d="M14 33 C2 33 -8 26 -8 13
                              C-8 0 4 -11 17 -10 C29 -9 36 1 35 14
                              C34 26 25 33 14 33 Z"/>
                        <path d="M1 12h25M16 2l10 10-10 10"/>
                    </svg>
                </a>
            </li>
        </ul>
    </div>
</section>
