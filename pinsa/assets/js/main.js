// Theme interactions. GSAP is supplied separately by WordPress.
(() => {
    'use strict';

    function initStory() {
        const trigger = document.getElementById('story-open');
        const modal = document.getElementById('prc-story');
        if (!trigger || !modal?.showModal) return;

        const scroll = modal.querySelector('.story-scroll');
        const dismiss = bindDialog(trigger, modal, scroll);
        modal.querySelector('.story-close').addEventListener('click', dismiss);
        trigger.hidden = false;

        function select(button) {
            for (const option of button.parentElement.querySelectorAll('button')) {
                option.setAttribute('aria-pressed', String(option === button));
                document.getElementById(option.getAttribute('aria-controls')).hidden = option !== button;
            }
        }

        const views = modal.querySelectorAll('.story-switch button');
        modal.querySelectorAll('.story-switch button, .story-tabs button').forEach(button => {
            button.addEventListener('click', () => {
                select(button);
                if (button.closest('.story-switch')) scroll.scrollTop = 0;
            });
        });
        initTeam(modal);
        modal.querySelector('.story-next').addEventListener('click', () => {
            views[1].click();
            views[1].focus({ preventScroll: true });
        });
        trigger.addEventListener('click', () => select(views[0]));
    }

    function initTeam(modal) {
        const track = modal.querySelector('.story-people');
        const cards = [...track.querySelectorAll('.team-card')];
        const [prev, next] = modal.querySelectorAll('.team-arrow');
        const status = modal.querySelector('.team-status');
        const count = cards.length;
        let active = 0;

        const team = track.closest('#story-team');
        const detail = team.querySelector('.team-detail');
        const heading = detail.querySelector('#bio-name');
        const texts = detail.querySelectorAll('.bio-text');
        // The carousel can include people whose full profiles are still pending.
        const published = cards.map((_, i) => i).filter(i => texts[i].childElementCount);
        function adjacentBio(step) {
            return published[(published.indexOf(active) + step + published.length) % published.length];
        }
        const previousBio = detail.querySelector('.bio-prev');
        const nextBio = detail.querySelector('.bio-next');
        const names = cards.map(card => card.querySelector('strong').textContent);
        const format = n => String(n).padStart(2, '0');
        const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

        function updateBio() {
            detail.querySelector('.bio-tagline').textContent = texts[active].dataset.tagline;
            heading.textContent = names[active];
            detail.querySelector('.bio-role').textContent = cards[active].querySelector('small').textContent;
            texts.forEach((text, i) => { text.hidden = i !== active; });
            previousBio.querySelector('strong').textContent = names[adjacentBio(-1)];
            nextBio.querySelector('strong').textContent = names[adjacentBio(1)];
            detail.querySelector('.bio-count').textContent = format(published.indexOf(active) + 1) + ' / ' + format(published.length);
        }

        function revealBio() {
            detail.scrollIntoView({ block: 'start', behavior: reduceMotion.matches ? 'instant' : 'smooth' });
        }

        function readBio(opening = false) {
            heading.focus({ preventScroll: true });
            if (!opening || reduceMotion.matches) revealBio();
        }

        // The scroll range grows while the inline panel unfolds.
        detail.addEventListener('transitionend', event => {
            if (event.target === detail && event.propertyName === 'grid-template-rows'
                && !detail.inert && document.activeElement === heading) revealBio();
        });

        function setExpanded(open, moveFocus = true) {
            team.classList.toggle('bio-open', open);
            detail.inert = !open;
            show(active);
            if (!moveFocus) return;
            if (open) {
                readBio(true);
            } else {
                cards[active].focus({ preventScroll: true });
                track.scrollIntoView({ block: 'center', behavior: reduceMotion.matches ? 'instant' : 'smooth' });
            }
        }

        detail.querySelector('.bio-close').addEventListener('click', () => setExpanded(false));
        previousBio.addEventListener('click', () => { show(adjacentBio(-1)); readBio(); });
        nextBio.addEventListener('click', () => { show(adjacentBio(1)); readBio(); });
        modal.addEventListener('close', () => setExpanded(false, false));
        modal.addEventListener('cancel', event => {
            if (detail.inert || team.hidden) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            setExpanded(false);
        }, true);

        function show(index) {
            active = (index + count) % count;
            if (!detail.inert && !published.includes(active)) return setExpanded(false);
            cards.forEach((card, i) => {
                let offset = (i - active + count) % count;
                if (offset > count / 2) offset -= count;
                // Keep the next pair mounted so they slide in from beyond the frame.
                card.setAttribute('aria-hidden', String(Math.abs(offset) > 2));
                card.classList.remove('show-bio');
                card.classList.toggle('wrap', Math.abs(offset - Number(card.dataset.slot)) > count / 2);
                card.dataset.slot = offset;
                card.style.setProperty('--slot', offset);
                card.style.setProperty('--direction', Math.sign(offset));
                card.setAttribute('aria-pressed', String(i === active));
                card.tabIndex = i === active ? 0 : -1;
                if (i === active && published.includes(i)) {
                    card.setAttribute('aria-controls', detail.id);
                    card.setAttribute('aria-expanded', String(!detail.inert));
                    card.setAttribute('aria-label', names[i] + (detail.inert ? ', Read full bio' : ', Close bio'));
                } else {
                    card.removeAttribute('aria-controls');
                    card.removeAttribute('aria-expanded');
                    card.setAttribute('aria-label', names[i]);
                }
            });
            if (!detail.inert) updateBio();
            const card = cards[active];
            status.textContent = card.querySelector('strong').textContent + ', ' + card.querySelector('small').textContent;
        }

        cards.forEach((card, i) => {
            card.addEventListener('click', event => {
                if (i !== active) return show(i);
                if (!published.includes(i)) return;
                if (detail.inert && event.pointerType === 'touch' && !card.classList.contains('show-bio')) {
                    card.classList.add('show-bio');
                    return;
                }
                setExpanded(detail.inert);
            });
            card.addEventListener('blur', () => card.classList.remove('show-bio'));
        });
        prev.addEventListener('click', () => show(active - 1));
        next.addEventListener('click', () => show(active + 1));
        track.parentElement.addEventListener('keydown', event => {
            if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
            event.preventDefault();
            show(active + (event.key === 'ArrowLeft' ? -1 : 1));
            if (track.contains(event.target)) cards[active].focus({ preventScroll: true });
        });
        let start;
        track.addEventListener('touchstart', e => { start = e.touches[0]; }, { passive: true });
        track.addEventListener('touchend', e => {
            const end = e.changedTouches[0];
            const dx = end.clientX - start.clientX;
            if (Math.abs(dx) > Math.max(40, Math.abs(end.clientY - start.clientY))) {
                show(active + (dx < 0 ? 1 : -1));
            }
        }, { passive: true });
        show(0);
    }

    function initTheme() {
        initNavigation();
        initHeroVideo();
        initDoughDialog();
        initStory();
        initDoughReveal();
        initPrivateLabel();
        initProductSpecs();
        initIngredients();
        initPresident();
    }

    function initScrollLogo(nav) {
        const copy = document.querySelector('#home .split-copy');
        const logo = copy?.querySelector('.logo');
        if (!logo) return;
        const reduced = matchMedia('(prefers-reduced-motion: reduce)');
        const smooth = t => {
            const x = Math.max(0, Math.min(1, t));
            return x * x * (3 - 2 * x);
        };

        // One image throughout. The anchor stays in the nav even when above it.
        nav.prepend(logo);
        let height, radius, size, stickyTop, stacked, dockSize, inset;
        function measure() {
            if (mobile.matches) return;
            height = copy.getBoundingClientRect().height;
            radius = nav.offsetHeight / 2;
            size = parseFloat(getComputedStyle(logo).width);
            const styles = getComputedStyle(nav);
            stickyTop = parseFloat(styles.top) || 0;
            dockSize = parseFloat(styles.getPropertyValue('--dock-size')) || 100;
            inset = parseFloat(styles.getPropertyValue('--dock-inset')) || 8;
            stacked = getComputedStyle(copy).display !== 'grid';
            render();
        }
        function render() {
            const remaining = copy.getBoundingClientRect().bottom - stickyTop;
            // The video can scroll away without advancing the animation.
            // Hold the seal against the toolbar until the cream band reaches it.
            const passed = height - remaining;
            const t = Math.max(0, Math.min(1, passed / height));
            const travel = reduced.matches ? Number(t === 1) : t;
            const dockY = inset + dockSize / 2 - radius;
            let diameter = size + (dockSize - size) * smooth(travel);
            let y = -height - radius;
            let opacity = 1;

            if (reduced.matches) {
                if (travel === 1) y = dockY;
            } else if (stacked) {
                // The two positions share the same center line. Switch only
                // while transparent, so the seal never travels across the copy.
                const leave = smooth(passed / 34);
                const arrive = smooth(1 - remaining / 96);
                if (t < .5) {
                    opacity = 1 - leave;
                    diameter = size + (dockSize - size) * leave;
                    y = Math.max(y, diameter / 2 - remaining - radius);
                } else {
                    opacity = arrive;
                    diameter = dockSize;
                    y = dockY;
                }
            } else {
                const center = diameter / 2 + inset * smooth(t);
                y = Math.max(y, center - Math.max(0, remaining) - radius);
            }
            logo.style.transform = 'translate(-50%, -50%) translate3d(0,' +
                y + 'px,0) scale(' + diameter / size + ')';
            logo.style.opacity = opacity;
            logo.style.visibility = opacity === 0 ? 'hidden' : 'visible';
        }
        const mobile = matchMedia('(max-width: 768px)');
        const hero = copy.closest('#home');
        const observer = window.ResizeObserver && new ResizeObserver(measure);

        function setLayout() {
            if (mobile.matches) {
                observer?.disconnect();
                window.removeEventListener('scroll', render);
                window.removeEventListener('resize', measure);
                window.removeEventListener('pageshow', measure);
                reduced.removeEventListener('change', render);
                for (const key of ['transform', 'opacity', 'visibility']) logo.style.removeProperty(key);
                hero.before(nav);
                return;
            }
            if (hero.nextElementSibling !== nav) hero.after(nav);
            measure();
            window.addEventListener('scroll', render, { passive: true });
            window.addEventListener('resize', measure);
            window.addEventListener('pageshow', measure);
            reduced.addEventListener('change', render);
            if (observer) [nav, copy, logo].forEach(el => observer.observe(el));
        }
        mobile.addEventListener('change', setLayout);
        setLayout();
    }

    function initNavigation() {
        // Navigation
        const navbar = document.querySelector('.navbar');
        const hamburger = document.querySelector('.hamburger');

        if (navbar) initScrollLogo(navbar);

        if (navbar && hamburger) {
            const mobile = matchMedia('(max-width: 768px)');

            const panel = navbar.querySelector('.prc-menu-panel');

            function placeMenu() {
                const room = window.innerHeight - navbar.getBoundingClientRect().bottom;
                navbar.style.setProperty('--menu-room', Math.max(0, room) + 'px');
            }

            function setOpen(open) {
                if (open) {
                    placeMenu();
                    window.addEventListener('resize', placeMenu);
                    window.addEventListener('scroll', placeMenu, { passive: true });
                } else {
                    window.removeEventListener('resize', placeMenu);
                    window.removeEventListener('scroll', placeMenu);
                }
                if (panel) {
                    panel.inert = mobile.matches && !open;
                    if (open) panel.scrollTop = 0;
                }
                navbar.classList.toggle('active', open);
                hamburger.setAttribute('aria-expanded', String(open));
                hamburger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
            }

            // Close the disclosure when keyboard focus moves on to the page.
            document.addEventListener('focusin', event => {
                if (navbar.classList.contains('active') && !navbar.contains(event.target)) setOpen(false);
            });
            panel?.addEventListener('click', event => {
                const link = event.target.closest('a[href^="#"]');
                if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                const target = document.getElementById(link.hash.slice(1));
                if (target) target.focus({ preventScroll: true });
            });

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
    }

    function initHeroVideo() {
        const hero = document.querySelector('#home.hero');
        if (!hero) return;
        const video = hero.querySelector('video');
        if (!video || video.error) return;
        const motion = matchMedia('(prefers-reduced-motion: reduce)');
        const control = hero.querySelector('.prc-playback');
        if (!control) return;
        let visible = !('IntersectionObserver' in window);
        let userPaused = motion.matches;
        function syncLabel() {
            control.dataset.playing = String(!video.paused);
            control.textContent = video.paused ? 'Play video' : 'Pause video';
        }
        control.hidden = false;
        control.addEventListener('click', () => {
            userPaused = !video.paused;
            update();
        });
        video.addEventListener('play', syncLabel);
        video.addEventListener('pause', syncLabel);
        video.addEventListener('error', () => { control.hidden = true; });
        syncLabel();

        function update() {
            if (userPaused || !visible || document.hidden) {
                video.pause();
                return;
            }
            // Keep the poster when the browser blocks autoplay.
            video.play().catch(() => { });
        }

        motion.addEventListener('change', () => {
            if (motion.matches) userPaused = true;
            update();
        });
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

        const dismiss = bindDialog(trigger, modal, copy);
        modal.addEventListener('submit', dismiss);
        trigger.hidden = false;
    }

    function bindDialog(trigger, modal, scroller) {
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
            scroller.scrollTop = 0;
            if (gsap && !motion.matches) {
                tween = gsap.fromTo(modal, { opacity: 0, y: 24 }, {
                    opacity: 1, y: 0, duration: 0.5, ease: 'power3.out',
                    clearProps: 'opacity,transform'
                });
            }
        });
        modal.addEventListener('cancel', dismiss);
        modal.addEventListener('click', event => {
            if (event.target !== modal) return;
            const rect = modal.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right ||
                event.clientY < rect.top || event.clientY > rect.bottom) dismiss(event);
        });
        motion.addEventListener('change', () => {
            if (motion.matches && modal.open) tween?.progress(1);
        });
        modal.addEventListener('close', () => {
            if (modal.open) return;
            reset();
            const back = trigger.closest('[inert]') ? document.querySelector('.hamburger') : trigger;
            back?.focus({ preventScroll: true });
        });
        return dismiss;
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

    function initProductSpecs() {
        const section = document.querySelector('#product-specs');
        if (!section) return;

        const controls = section.querySelector('.spec-controls');
        const panels = section.querySelectorAll('article');
        const status = section.querySelector('[role="status"]');
        function selectCrust() {
            const [shape, size] = controls.querySelectorAll(':checked');
            panels.forEach(panel => {
                panel.hidden = panel.dataset.shape !== shape.value || panel.dataset.size !== size.value;
                if (!panel.hidden) {
                    status.textContent = panel.querySelector('h4').textContent + ', ' +
                        Array.from(panel.querySelectorAll('.spec-cards dd'), item => item.textContent).join(', ');
                }
            });
        }

        controls.hidden = false;
        selectCrust();
        controls.addEventListener('change', selectCrust);
        window.addEventListener('pageshow', selectCrust);

        // Keep the heading shared while the ingredients slide over the specs.
        if (!window.ResizeObserver) return;
        const formats = section.closest('.pinsa-formats');
        const heading = formats.querySelector('.pinsa-formats-heading');
        const inner = section.querySelector('.spec-inner');
        const examples = formats.querySelector('.pinsa-formats-examples');
        const desktop = matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference) and (pointer: fine)');
        let lastWheel = 0;
        let stoppedAt = 0;
        let stoppedDirection = 0;

        // Only shorten a wheel gesture that would cross a panel boundary.
        // Let a new gesture or a change of direction leave immediately.
        function stopAtPanel(event) {
            if (!event.cancelable || event.defaultPrevented || event.ctrlKey || event.shiftKey ||
                Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
                event.target.closest('dialog, textarea, select, [role="dialog"]')) return;

            const direction = Math.sign(event.deltaY);
            const elapsed = event.timeStamp - lastWheel;
            lastWheel = event.timeStamp;
            if (direction === stoppedDirection && elapsed < 110 && event.timeStamp - stoppedAt < 450) {
                event.preventDefault();
                return;
            }
            stoppedDirection = 0;

            const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
            const distance = Math.abs(event.deltaY * unit);
            const top = parseFloat(getComputedStyle(heading).top);
            const first = formats.getBoundingClientRect().top - top;
            const second = examples.getBoundingClientRect().top - top - heading.offsetHeight;
            const stops = direction > 0 ? [first, second] : [second, first];
            const offset = stops.find(value => value * direction > 1 && Math.abs(value) <= distance);
            if (offset === undefined) return;

            event.preventDefault();
            window.scrollBy({ top: offset, behavior: 'instant' });
            stoppedDirection = direction;
            stoppedAt = event.timeStamp;
        }

        function checkFit() {
            const top = parseFloat(getComputedStyle(heading).top);
            formats.style.setProperty('--heading-height', heading.offsetHeight + 'px');
            const fits = heading.offsetHeight + inner.offsetHeight + top <= window.innerHeight;
            formats.classList.toggle('can-pin', fits);
            if (fits && desktop.matches) {
                window.addEventListener('wheel', stopAtPanel, { passive: false });
            } else {
                window.removeEventListener('wheel', stopAtPanel);
                stoppedDirection = 0;
            }
        }
        desktop.addEventListener('change', checkFit);
        const observer = new ResizeObserver(checkFit);
        observer.observe(inner);
        observer.observe(heading);
        window.addEventListener('resize', checkFit);
        checkFit();

        // Restore the controls if focus moves back from Start Building.
        controls.addEventListener('focusin', () => {
            if (section.nextElementSibling.getBoundingClientRect().top < controls.getBoundingClientRect().bottom) {
                formats.scrollIntoView({ behavior: 'instant' });
            }
        });
    }

    function initIngredients() {
        if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (entry.intersectionRatio < 0.45) continue;
                observer.unobserve(entry.target);
                const art = entry.target;
                art.classList.add('prc-assemble');

                // Replay the existing stagger once per entry, never mid-drop.
                const arch = art.closest('.prc-arch') || art;
                arch.addEventListener('pointerenter', event => {
                    if (event.pointerType === 'touch' || !art.getAnimations ||
                        matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                    const drops = art.getAnimations({ subtree: true })
                        .filter(animation => animation.animationName === 'prc-stack-drop');
                    if (drops.some(animation => animation.playState !== 'finished')) return;
                    drops.forEach(animation => animation.play());
                });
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
        const quote = document.querySelector('.prc-president blockquote');
        const gsap = window.gsap;
        const motion = matchMedia('(prefers-reduced-motion: reduce)');
        if (!quote || !gsap || motion.matches || !window.IntersectionObserver ||
            !window.ResizeObserver) return;

        const observer = new IntersectionObserver(entries => {
            if (!entries.some(entry => entry.isIntersecting)) return;
            observer.disconnect();
            if (!motion.matches && quote.isConnected) reveal();
        });
        Promise.resolve(document.fonts?.ready).then(() => observer.observe(quote));

        // Measure the rendered lines before modifying the DOM. Preserve inline emphasis.
        function split(p) {
            const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
            const range = document.createRange();
            const lines = [];
            let top;
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
                for (const word of node.data.matchAll(/\S+/g)) {
                    range.setStart(node, word.index);
                    range.setEnd(node, word.index + word[0].length);
                    const y = range.getBoundingClientRect().top;
                    if (top === undefined || Math.abs(y - top) > 2) {
                        lines.push(range.cloneRange());
                        top = y;
                    } else {
                        lines[lines.length - 1].setEnd(range.endContainer, range.endOffset);
                    }
                }
            }
            return lines.map(line => {
                const mask = document.createElement('span');
                mask.className = 'prc-quote-mask';
                const text = document.createElement('span');
                const parent = line.commonAncestorContainer;
                const strong = (parent.nodeType === 1 ? parent : parent.parentElement).closest('strong');
                const content = line.cloneContents();
                if (strong) {
                    const emphasis = document.createElement('strong');
                    emphasis.append(content);
                    text.append(emphasis);
                } else text.append(content);
                mask.append(text);
                return mask;
            });
        }

        function reveal() {
            const blocks = Array.from(quote.querySelectorAll('p'), p => ({
                p, original: Array.from(p.childNodes), masks: split(p)
            }));
            const targets = blocks.flatMap(block => block.masks.map(mask => mask.firstChild));
            if (!targets.length || blocks.some(block => !block.masks.length)) return;
            const width = quote.clientWidth;
            const height = quote.clientHeight;
            let tween;
            const resize = new ResizeObserver(() => {
                if (quote.clientWidth !== width || Math.abs(quote.clientHeight - height) > 1) finish();
            });
            function finish() {
                resize.disconnect();
                motion.removeEventListener('change', finish);
                window.removeEventListener('beforeprint', finish);
                tween?.kill();
                blocks.forEach(({ p, original }) => p.replaceChildren(...original));
            }
            blocks.forEach(({ p, masks }) => p.replaceChildren(...masks));
            if (Math.abs(quote.clientHeight - height) > 1 ||
                targets.some(line => line.scrollWidth > line.clientWidth + 1)) return finish();
            motion.addEventListener('change', finish);
            window.addEventListener('beforeprint', finish);
            resize.observe(quote);
            tween = gsap.fromTo(targets, { yPercent: 105 }, {
                yPercent: 0, duration: .8, ease: 'sine.inOut',
                stagger: Math.min(.32, 4.2 / Math.max(1, targets.length - 1)),
                onComplete: finish
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTheme, { once: true });
    } else {
        initTheme();
    }
})();

(() => {
    const video = document.querySelector('.prc-split .split-film video');

    if (!video) return;

    function updateVideoPosition() {
        video.classList.toggle(
            'is-pinsa-slice',
            video.currentTime >= 114.5
        );
    }

    video.addEventListener('timeupdate', updateVideoPosition);
    video.addEventListener('seeked', updateVideoPosition);
    video.addEventListener('loadedmetadata', updateVideoPosition);

    updateVideoPosition();
})();
