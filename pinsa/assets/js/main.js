// Navigation
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');

if (navbar && hamburger) {
    hamburger.addEventListener('click', () => {
        navbar.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', navbar.classList.contains('active'));
    });
}

(() => {
    function initNavBorder() {
        const nav = document.querySelector('.navbar');
        const hero = document.querySelector('#home.hero');
        if (!nav || !hero) return;

        function updateBorder() {
            const pastHero = hero.getBoundingClientRect().bottom <= nav.getBoundingClientRect().bottom;
            nav.classList.toggle('prc-past-hero', pastHero);
        }

        updateBorder();
        window.addEventListener('scroll', updateBorder, { passive: true });
        window.addEventListener('resize', updateBorder);
        window.addEventListener('pageshow', updateBorder);
        if ('ResizeObserver' in window) {
            const observer = new ResizeObserver(updateBorder);
            observer.observe(nav);
            observer.observe(hero);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initNavBorder, { once: true });
    } else {
        initNavBorder();
    }
})();
// Fade the dough features in together, once, without moving the layout.
(() => {
    const row = document.querySelector('#pinsa .pinsa-features');
    const gsap = window.gsap;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (!row || !gsap || !window.IntersectionObserver || motion.matches) return;

    const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        fade.play();
    });
    const fade = gsap.from(row, {
        paused: true,
        immediateRender: true,
        opacity: 0,
        duration: 0.65,
        ease: 'sine.inOut',
        onComplete: finish
    });

    function finish() {
        observer.disconnect();
        fade.kill();
        row.style.removeProperty('opacity');
        motion.removeEventListener('change', finish);
        window.removeEventListener('beforeprint', finish);
    }

    motion.addEventListener('change', finish);
    window.addEventListener('beforeprint', finish);
    observer.observe(row);
})();

// Grow the private-label wheat once. Leave all content visible by default.
(() => {
    const block = document.querySelector('#private-label .pinsa-stalk');
    const gsap = window.gsap;
    if (!block || !gsap || !window.IntersectionObserver) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;

    const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (motion.matches) return;

        const paired = matchMedia('(min-width: 800px)').matches;
        const timeline = gsap.timeline({ onComplete: cleanup });
        const rows = block.querySelectorAll('li');
        const stem = block.querySelector('.pinsa-stem');
        const bounds = stem.getBoundingClientRect();
        const duration = paired ? 0.85 : 1.15;
        timeline.from(stem, { scaleY: 0, duration, ease: 'none', clearProps: 'transform' });
        rows.forEach(row => {
            const box = row.getBoundingClientRect();
            const time = duration * (box.top + box.height / 2 - bounds.top) / bounds.height;
            timeline.fromTo(row.querySelector('.pinsa-branch'), {
                clipPath: 'inset(0% 100% 0% 0%)'
            }, {
                clipPath: 'inset(0% 0% 0% 0%)', duration: 0.25, clearProps: 'clipPath'
            }, time);
            timeline.from(row.querySelectorAll('h3, p'), {
                opacity: 0, duration: 0.38, clearProps: 'opacity'
            }, time + 0.08);
        });

        function finish() { timeline.progress(1); }
        function cleanup() {
            motion.removeEventListener('change', finish);
            window.removeEventListener('beforeprint', finish);
        }
        motion.addEventListener('change', finish);
        window.addEventListener('beforeprint', finish);
    }, { rootMargin: '0px 0px 60px 0px' });
    observer.observe(block);
})();
