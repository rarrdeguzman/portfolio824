<!-- productFormats -->
<section id="product-formats" class="pinsa-formats" aria-labelledby="pinsa-formats-title">
    <header class="pinsa-formats-heading">
        <h2 id="pinsa-formats-title">Explore the possibilities</h2>
        <p>Discover different sizes, shapes and topping combinations for your menu</p>
    </header>

    <div class="pinsa-formats-inner">
        <div class="pinsa-formats-group">
            <div>
                <h3>Single serving</h3>
                <p>A small round base for one, for a lunch menu</p>
            </div>
            <div>
                <h3>Sharing size</h3>
                <p>Slice a large oval into strips for a table to share</p>
            </div>
        </div>

        <div id="build" class="prc-arch" aria-hidden="true">
            <svg class="prc-arch-frame" viewBox="0 0 500 466" fill="none" stroke="currentColor" focusable="false">
                <path stroke-width="1.6" d="M60 453V199a190 190 0 0 1 380 0v254Z"/>
                <path d="M71 453V199a179 179 0 0 1 358 0v254"/>
                <g stroke-width="3" stroke-linecap="round" stroke-dasharray="0 8">
                    <path d="M8 124h40m404 0h40M8 210h40m404 0h40M8 281h40m404 0h40"/>
                </g>
                <g id="prc-arch-wheat" stroke-width="1.6" stroke-linecap="round">
                    <path d="M60 453Q23 419 20 355M52 445Q35 420 5 415M49 440Q41 420 47 398"/>
                    <path fill="currentColor" stroke="none" d="M20 361Q12 349 19 337Q28 350 20 361
                        M22 374Q9 370 8 355Q21 360 22 374 M22 374Q20 361 32 353Q34 367 22 374
                        M25 387Q11 383 9 370Q22 374 25 387 M25 387Q21 375 35 366Q36 380 25 387
                        M30 401Q15 397 12 384Q26 387 30 401 M30 401Q25 388 38 379Q41 391 30 401
                        M51 444Q18 432 5 415Q32 425 51 444 M48 436Q38 409 48 394Q51 409 48 436"/>
                </g>
                <use href="#prc-arch-wheat" transform="translate(500 0) scale(-1 1)"/>
            </svg>
            <div class="prc-stack-art" aria-hidden="true"
                style="--ingredients: url('<?php echo esc_url(get_theme_file_uri('assets/images/prc-ingredients.webp')); ?>')">
                <span class="prc-layer prc-crust"></span>
                <span class="prc-layer prc-cheese"></span>
                <span class="prc-layer prc-tomato"></span>
                <span class="prc-layer prc-basil"></span>
            </div>
        </div>

        <div class="pinsa-formats-group">
            <div>
                <h3>Margherita</h3>
                <p>Top a round with tomato, mozzarella and basil</p>
            </div>
            <div>
                <h3>Garden vegetable</h3>
                <p>Try a large oval with pesto and roasted peppers</p>
            </div>
        </div>
    </div>

    <div class="pinsa-formats-action">
        <a class="pinsa-formats-button" href="#contact">Start Building
            <svg width="21" height="18" aria-hidden="true" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12h25M16 2l10 10-10 10" />
            </svg>
        </a>
    </div>
</section>
<script>
    (() => {
        const art = document.querySelector('#product-formats .prc-stack-art');
        if (!art || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.intersectionRatio < 0.45) return;
            observer.disconnect();
            art.classList.add('prc-assemble');
        }, {
            threshold: 0.45
        });
        const image = new Image();
        image.onload = () => observer.observe(art);
        image.src = art.style.getPropertyValue('--ingredients').trim().replace(/^url\(["']?|["']?\)$/g, '');
    })();
</script>
