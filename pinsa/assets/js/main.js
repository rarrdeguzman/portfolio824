// Theme interactions. GSAP is supplied separately by WordPress.
(() => {
    'use strict';

    function initTheme() {
        initNavigation();
        initHeroVideo();
        initDoughDialog();
        initDoughReveal();
        initPrivateLabel();
        initIngredients();
        initPresident();
    }

    function initNavigation() {
        // Navigation
        const navbar = document.querySelector('.navbar');
        const hamburger = document.querySelector('.hamburger');

        if (navbar && hamburger) {
            const mobile = matchMedia('(max-width: 768px)');

            const panel = navbar.querySelector('.prc-menu-panel');

            function setOpen(open) {
                if (panel) {
                    panel.inert = mobile.matches && !open;
                    if (open) panel.scrollTop = 0;
                }
                navbar.classList.toggle('active', open);
                hamburger.setAttribute('aria-expanded', String(open));
                hamburger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
            }

            hamburger.addEventListener('click', () => {
                setOpen(!navbar.classList.contains('active'));
            });

            document.addEventListener('click', event => {
                if (!navbar.classList.contains('active')) return;
                if (!navbar.contains(event.target) || event.target.closest('a[href]')) {
                    setOpen(false);
                }
            });

            document.addEventListener('keydown', event => {
                if (event.key !== 'Escape' || !navbar.classList.contains('active')) return;
                setOpen(false);
                hamburger.focus({ preventScroll: true });
            });

            mobile.addEventListener('change', () => setOpen(false));
            setOpen(false);
        }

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
        initNavBorder();
    }

    function initHeroVideo() {
        const hero = document.querySelector('#home.hero');
        if (!hero) return;
        const video = hero.querySelector('video');
        if (!video || video.error) return;
        const motion = matchMedia('(prefers-reduced-motion: reduce)');
        let visible = !('IntersectionObserver' in window);

        function update() {
            if (motion.matches || !visible || document.hidden) {
                video.pause();
                return;
            }
            // Keep the poster when the browser blocks autoplay.
            video.play().catch(() => {});
        }

        motion.addEventListener('change', update);
        document.addEventListener('visibilitychange', update);
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(([entry]) => {
                visible = entry.isIntersecting;
                update();
            }).observe(video);
        } else update();
    }

    function initDoughDialog() {
        const section = document.querySelector('#pinsa');
        if (!section) return;
        const trigger = section.querySelector('.pinsa-intro-button');
        const modal = section.querySelector('dialog');
        if (!trigger || !modal) return;
        const copy = modal.querySelector('.pinsa-dough-copy');
        if (!copy || typeof modal.showModal !== 'function') return;

        const motion = matchMedia('(prefers-reduced-motion: reduce)');
        const gsap = window.gsap;
        let tween;

        function reset() {
            tween?.kill();
            tween = null;
            modal.classList.remove('is-closing');
            modal.style.removeProperty('opacity');
            modal.style.removeProperty('transform');
        }

        function dismiss(event) {
            event.preventDefault();
            if (!modal.open || modal.classList.contains('is-closing')) return;
            if (!gsap || motion.matches) {
                modal.close();
                return;
            }
            tween?.kill();
            modal.classList.add('is-closing');
            tween = gsap.to(modal, {
                opacity: 0, y: 24, duration: 0.3, ease: 'power2.in',
                onComplete: () => modal.close()
            });
        }

        trigger.addEventListener('click', () => {
            if (modal.open) return;
            reset();
            modal.showModal();
            copy.scrollTop = 0;
            if (gsap && !motion.matches) {
                tween = gsap.fromTo(modal, { opacity: 0, y: 24 }, {
                    opacity: 1, y: 0, duration: 0.5, ease: 'power3.out',
                    clearProps: 'opacity,transform'
                });
            }
        });
        modal.addEventListener('submit', dismiss);
        modal.addEventListener('cancel', dismiss);
        modal.addEventListener('click', event => {
            if (event.target === modal) dismiss(event);
        });
        motion.addEventListener('change', () => {
            if (motion.matches && modal.open) tween?.progress(1);
        });
        modal.addEventListener('close', () => {
            if (modal.open) return;
            reset();
            trigger.focus({ preventScroll: true });
        });
        trigger.hidden = false;
    }

    function initDoughReveal() {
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
    }

    function initPrivateLabel() {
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
    }

    function initIngredients() {
        if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (entry.intersectionRatio < 0.45) continue;
                observer.unobserve(entry.target);
                entry.target.classList.add('prc-assemble');
            }
        }, { threshold: 0.45 });

        // Use the resolved stylesheet URL so the animation waits for the actual sprite.
        document.querySelectorAll('.prc-stack-art').forEach(art => {
            const crust = art.querySelector('.prc-crust');
            if (!crust) return;
            const background = getComputedStyle(crust).backgroundImage;
            if (!background.startsWith('url(')) return;
            const image = new Image();
            image.onload = () => observer.observe(art);
            image.src = background.slice(4, -1).replace(/^["']|["']$/g, '');
        });
    }

    function initPresident() {
        const figure = document.querySelector('.prc-president');
        if (!figure) return;
        const copy = figure.querySelector('p');
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

        async function init() {
            const gsap = window.gsap;
            if (!gsap || !window.IntersectionObserver || !window.ResizeObserver || motion.matches) return;
            if (document.fonts) await document.fonts.ready;
            if (motion.matches || !figure.isConnected) return;

            const observer = new IntersectionObserver(entries => {
                if (!entries.some(entry => entry.isIntersecting)) return;
                observer.disconnect();
                if (!motion.matches) reveal(gsap);
            });
            observer.observe(copy);
        }

        function reveal(gsap) {
            // Measure real word positions without inserting wrappers during layout.
            const original = copy.firstChild;
            if (!original || original.nodeType !== Node.TEXT_NODE) return;
            const range = document.createRange();
            const lines = [];
            let top;
            for (const word of original.data.matchAll(/\S+/g)) {
                range.setStart(original, word.index);
                range.setEnd(original, word.index + word[0].length);
                const y = range.getBoundingClientRect().top;
                if (top === undefined || Math.abs(y - top) > 2) {
                    lines.push([]);
                    top = y;
                }
                lines[lines.length - 1].push(word[0]);
            }
            if (!lines.length) return;
            const width = copy.clientWidth;
            const height = copy.clientHeight;
            const fragment = document.createDocumentFragment();
            const targets = lines.map((words, index) => {
                const mask = document.createElement('span');
                const line = document.createElement('span');
                mask.className = 'prc-quote-mask';
                line.textContent = words.join(' ') + (index === lines.length - 1 ? '' : ' ');
                mask.append(line);
                fragment.append(mask);
                return line;
            });

            const caption = figure.querySelector('figcaption');
            let tween;
            const resize = new ResizeObserver(() => {
                if (copy.clientWidth !== width || Math.abs(copy.clientHeight - height) > 1) finish();
            });

            function finish() {
                resize.disconnect();
                motion.removeEventListener('change', finish);
                window.removeEventListener('beforeprint', finish);
                if (tween) tween.kill();
                caption.style.removeProperty("opacity");
                copy.replaceChildren(original);
            }
            copy.replaceChildren(fragment);
            if (Math.abs(copy.clientHeight - height) > 1) return finish();
            motion.addEventListener('change', finish);
            window.addEventListener('beforeprint', finish);
            resize.observe(copy);
            // Leave a distinct beat between lines, with a shorter interval for narrow screens.
            const beat = Math.min(0.46, 4.2 / Math.max(1, lines.length - 1));
            tween = gsap.timeline({
                onComplete: finish
            });
            tween.fromTo(targets, {
                yPercent: 105
            }, {
                yPercent: 0,
                duration: 0.86,
                ease: 'sine.inOut',
                stagger: beat
            }).fromTo(caption, {
                opacity: 0
            }, {
                opacity: 1,
                duration: 0.45,
                ease: 'sine.out'
            }, '-=0.12');
        }
        init();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTheme, { once: true });
    } else {
        initTheme();
    }
})();
