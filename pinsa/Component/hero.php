<!-- hero -->
<section id="home" class="hero prc-split" aria-labelledby="split-title">
    <div class="split-copy">
        <p class="split-origin">Roman tradition · Canadian made</p>
        <h1 id="split-title"><span>Your brand.</span> <span>Our pinsa.</span></h1>
        <p class="split-description">From par-baked crusts to fully topped pinsas, made for your menu or retail line</p>
        <div class="split-links">
            <a class="split-primary" href="#contact">Request a Sample
                <svg class="split-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                    <path d="M4 12h16m-7-7 7 7-7 7" />
                </svg>
            </a>
            <a href="#solutions">Explore Solutions</a>
        </div>
    </div>
    <figure class="split-film">
        <video muted playsinline loop preload="none" aria-hidden="true"
            poster="<?php echo esc_url(get_theme_file_uri('assets/images/hero.jpg')); ?>"
            src="<?php echo esc_url(get_theme_file_uri('assets/images/hero.mp4')); ?>">
        </video>
        <button class="hold" type="button" hidden aria-label="Play background video" data-paused>
        </button>
    </figure>
    <script>
        (() => {
            const hero = document.currentScript.closest('#home');
            const video = hero.querySelector('video');
            const control = hero.querySelector('.hold');
            const motion = matchMedia('(prefers-reduced-motion: reduce)');
            let enabled = !motion.matches;
            let visible = true;

            function label() {
                control.toggleAttribute('data-paused', video.paused);
                control.setAttribute('aria-label', video.paused ? 'Play background video' : 'Pause background video');
            }

            function update() {
                if (enabled && visible && !document.hidden) video.play().catch(label);
                else video.pause();
            }
            control.addEventListener('click', () => {
                enabled = video.paused;
                update();
            });
            video.addEventListener('play', label);
            video.addEventListener('pause', label);
            video.addEventListener('error', () => {
                control.hidden = true;
            });
            motion.addEventListener('change', () => {
                enabled = !motion.matches;
                update();
            });
            document.addEventListener('visibilitychange', update);
            control.hidden = false;
            if ('IntersectionObserver' in window) {
                new IntersectionObserver(([entry]) => {
                    visible = entry.isIntersecting;
                    update();
                }).observe(hero);
            } else update();
        })();
    </script>
</section>