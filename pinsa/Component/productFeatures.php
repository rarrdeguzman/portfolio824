<style>
#proof.prc-panorama {
    padding: 0;
    text-align: left;
    background: var(--prc-paper, #fcfbf9);
    --proof-edge: max(6%, (100% - 1200px) / 2);
}
#proof .prc-panorama-banner {
    position: relative;
    isolation: isolate;
    display: flex;
    align-items: flex-end;
    box-sizing: border-box;
    min-height: clamp(350px, 33vw, 590px);
    padding: clamp(35px, 4.2vw, 78px) var(--proof-edge);
    background: #312017;
}
#proof .prc-panorama-banner img,
#proof .prc-panorama-banner::before {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 63%;
    z-index: -2;
}
#proof .prc-panorama-banner::before {
    content: "";
    z-index: -1;
    background: linear-gradient(90deg, rgba(20,12,6,.89), rgba(20,12,6,.68) 34%, transparent 73%);
}
#proof #pinsa-proof-title {
    margin: 0;
    color: #fffdf7;
    font: 400 clamp(2.375rem, 4.2vw, 4rem)/1.08 var(--prc-display, sans-serif);
    letter-spacing: .055em;
    text-transform: uppercase;
    overflow-wrap: anywhere;
}
#proof #pinsa-proof-title::after,
#proof .prc-panorama-list li:not(:last-child)::before {
    content: "";
    display: block;
    background: var(--prc-wheat, #dfa536);
    width: 2.5rem;
    height: 3px;
    border-radius: 3px;
}
#proof #pinsa-proof-title::after { margin-top: 20px; }
#proof .prc-panorama-list {
    margin: 0;
    padding: clamp(40px, 4vw, 68px) var(--proof-edge);
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(32px, 3.4vw, 56px) 6%;
    list-style: none;
    color: var(--prc-copy, #51524f);
    font: 400 clamp(1.125rem, 1.5vw, 1.375rem)/1.25 var(--prc-font, sans-serif);
    text-wrap: balance;
}
#proof .prc-panorama-list li { margin: 0; padding: 0; }
#proof .prc-panorama-list li:not(:last-child)::before {
    width: 2rem;
    margin-bottom: 12px;
}
#proof .prc-panorama-list li:last-child { align-self: end; }
#proof .pinsa-proof-button {
    margin: 0;
    padding: 14px 26px;
    gap: 16px;
    font-size: 1rem;
    background: #00453c;
    color: #fffdf7;
}
#proof .pinsa-proof-button:hover { background: #126152; }
#proof .pinsa-proof-button:focus-visible { outline: 3px solid #855317; outline-offset: 4px; }
#proof .pinsa-proof-button svg { width: 20px; flex: none; }
@media (min-width: 561px) {
    #proof .prc-panorama-list li:not(:last-child) { max-width: 26ch; }
}
@media (min-width: 851px) {
    #proof .prc-panorama-banner { min-height: clamp(315px, 29.7vw, 531px); }
}
@media (max-width: 850px) {
    #proof .prc-panorama-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    #proof .prc-panorama-banner::before {
        background: linear-gradient(20deg, rgba(17,10,5,.96), rgba(17,10,5,.63) 44%, transparent 80%);
    }
}
@media (max-width: 560px) {
    #proof .prc-panorama-banner { min-height: 375px; }
    #proof #pinsa-proof-title { font-size: clamp(1.625rem, 8.5vw, 2.375rem); }
    #proof .prc-panorama-list { grid-template-columns: 1fr; gap: 22px; padding-block: 34px 42px; }
    #proof .prc-panorama-list li:not(:last-child) {
        display: grid;
        grid-template-columns: 22px 1fr;
        gap: 14px;
        text-wrap: pretty;
    }
    #proof .prc-panorama-list li:not(:last-child)::before { width: 22px; margin: .53em 0 0; }
    #proof .prc-panorama-list li:last-child { margin-top: 8px; justify-self: center; }
}
</style>

<section id="proof" class="pinsa-proof prc-panorama" aria-labelledby="pinsa-proof-title">
    <div class="prc-panorama-banner">
        <img src="<?php echo esc_url(get_theme_file_uri('assets/images/prc-oven-crust.webp')); ?>"
             width="1800" height="1211" alt="" loading="lazy" decoding="async">
        <h2 id="pinsa-proof-title">Designed for<br>consistency and<br>convenience</h2>
    </div>
    <ul class="prc-panorama-list">
        <li>Uniform crusts for consistent results</li>
        <li>Par-baked bases to reduce preparation time</li>
        <li>Frozen portions to help minimize waste</li>
        <li>Custom specifications for your operation</li>
        <li>Flexible packaging for foodservice and retail</li>
        <li>
            <a class="pinsa-proof-button" href="#contact">
                Request a Sample
                <svg aria-hidden="true" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12h25M16 2l10 10-10 10"/>
                </svg>
            </a>
        </li>
    </ul>
</section>
