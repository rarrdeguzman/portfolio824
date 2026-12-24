<figure class="prc-president prc-skyline" aria-labelledby="prc-president-name">
    <img class="prc-landmark prc-rome" alt="" width="568" height="234" decoding="async"
        src="<?php echo esc_url(get_theme_file_uri('assets/images/Rome.svg')); ?>">
    <img class="prc-landmark prc-ottawa" alt="" width="552" height="279" decoding="async"
        src="<?php echo esc_url(get_theme_file_uri('assets/images/Ottawa.svg')); ?>">
    <blockquote>
        <p style="font-weight: 500; line-height: 1.52;">"The Real Pinsa" (Pinsa Romana Canada) is “REAL” because it stays true to the original Roman tradition with a unique blend of fava, rice, wheat, and sourdough flour. Our dough undergoes a 72‑hour fermentation process, creating the light, airy crust that defines authentic pinsa. When purchasing a pinsa, ask yourself: Does it use a traditional flour blend? Has it been fermented for 72 hours? If not, you may not be getting the REAL thing. At Pinsa Romana Canada (THE REAL PINSA), we maintain the highest standards that set us apart from the imitators.</p>
    </blockquote>
    <figcaption id="prc-president-name">President - Joe Princiotta</figcaption>
</figure>
<script>
    (() => {
        const figure = document.currentScript.previousElementSibling;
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
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init, {
                once: true
            });
        } else init();
    })();
</script>