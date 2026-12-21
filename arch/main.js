// Nav start
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');

hamburger.addEventListener('click', () => {
    navbar.classList.toggle('active');

    hamburger.setAttribute(
        'aria-expanded',
        navbar.classList.contains('active')
    );
});

// Append to main.js. Keep the existing menu code.
; (() => {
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


// Nav end
