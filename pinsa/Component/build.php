<style>
    #build.prc-stack {
        background: radial-gradient(ellipse at 28% 60%, #07564a, transparent 54%), #003e35;
        color: #fff6e5;
        padding: clamp(28px, 3vw, 54px) 6%;
        text-align: left;
        font-family: var(--prc-font, sans-serif);
    }

    #build .prc-stack-inner {
        max-width: 1160px;
        margin: auto;
        display: grid;
        grid-template-columns: 46% 48%;
        align-items: center;
        justify-content: space-between;
    }

    #build .prc-stack-art {
        position: relative;
        width: min(100%, 490px);
        aspect-ratio: 1.26;
        justify-self: center;
    }

    #build .prc-stack-art::after {
        content: "";
        position: absolute;
        inset: 93% 6% -4%;
        background: radial-gradient(ellipse, #001813ad, transparent 70%);
    }

    #build .prc-layer {
        position: absolute;
        left: 50%;
        aspect-ratio: 1;
        transform: translateX(-50%);
        background: var(--ingredients) center/contain no-repeat;
        pointer-events: none;
    }

    #build .prc-crust {
        width: 96%;
        bottom: -2%;
        clip-path: inset(71% 0 0);
        z-index: 1;
    }

    #build .prc-cheese {
        width: 69%;
        bottom: 8%;
        clip-path: inset(51% 0 29%);
        z-index: 2;
        --drop: 22%;
    }

    #build .prc-tomato {
        width: 69%;
        bottom: 6%;
        clip-path: inset(28.5% 0 49%);
        z-index: 3;
        --drop: 40%;
    }

    #build .prc-basil {
        width: 62%;
        top: 0;
        clip-path: inset(0 0 71.5%);
        z-index: 4;
        --drop: 68%;
    }

    #build .prc-guide {
        position: absolute;
        left: 4%;
        width: 10%;
        height: 3px;
        background: radial-gradient(circle, #e5ac48 1px, transparent 1.5px) center/8px 3px;
    }

    #build .prc-guide::after {
        content: "";
        display: block;
        width: 100%;
        height: 100%;
        background: inherit;
        transform: translateX(820%);
    }

    #build #pinsa-build-title {
        margin: 0;
        color: inherit;
        font: 400 clamp(2.6rem, 5.3vw, 4.65rem)/1.08 var(--prc-display, sans-serif);
        text-transform: uppercase;
        letter-spacing: .055em;
    }

    #build .prc-stack-inner p {
        margin: 14px 0 0;
        color: inherit;
        max-width: 36ch;
        text-wrap: balance;
        font-size: clamp(1.125rem, 1.6vw, 1.45rem);
        line-height: 1.32;
    }

    #build .prc-stack-link {
        display: inline-flex;
        align-items: center;
        gap: 18px;
        text-decoration: none;
        font-size: 1.0625rem;
        font-weight: 700;
        line-height: 1.25;
        color: #003e35;
        background: #fff3df;
        border-radius: 100px;
        padding: 15px 28px;
        margin-top: clamp(22px, 2.4vw, 36px);
    }

    #build .prc-stack-link:hover {
        background: #f2c571;
    }

    #build .prc-stack-link:focus-visible {
        outline: 3px solid #f2c571;
        outline-offset: 5px;
    }

    @media (min-width: 851px) {
        #build.prc-stack {
            padding-block: clamp(23px, 2.3vw, 42px);
        }

        #build .prc-stack-art {
            width: min(93%, 455px);
        }
    }

    @media (max-width: 720px) {
        #build .prc-stack-inner {
            grid-template-columns: 1fr;
            gap: 26px;
            text-align: center;
        }

        #build .prc-stack-art {
            width: min(95%, 345px);
        }

        #build .prc-stack-inner p {
            margin-inline: auto;
        }

        #build.prc-stack {
            padding-block: 30px 40px;
        }
    }

    @media (prefers-reduced-motion: no-preference) {
        #build .prc-assemble .prc-layer:not(.prc-crust) {
            animation: prc-stack-drop 1.75s ease-in-out both;
        }

        #build .prc-assemble .prc-tomato {
            animation-delay: .08s;
        }

        #build .prc-assemble .prc-basil {
            animation-delay: .16s;
        }

        @keyframes prc-stack-drop {

            0%,
            100% {
                transform: translateX(-50%);
            }

            42%,
            56% {
                transform: translate(-50%, var(--drop));
            }
        }
    }
</style>

<section id="build" class="prc-stack" aria-labelledby="pinsa-build-title">
    <div class="prc-stack-inner">
        <div class="prc-stack-art" aria-hidden="true"
            style="--ingredients: url('<?php echo esc_url(get_theme_file_uri('assets/images/prc-ingredients.webp')); ?>')">
            <span class="prc-layer prc-crust"></span>
            <span class="prc-layer prc-cheese"></span>
            <span class="prc-layer prc-tomato"></span>
            <span class="prc-layer prc-basil"></span>
            <span class="prc-guide" style="top: 13%"></span>
            <span class="prc-guide" style="top: 40%"></span>
            <span class="prc-guide" style="top: 62%"></span>
        </div>
        <div>
            <h2 id="pinsa-build-title">Build a Pinsa</h2>
            <p>Choose a shape, portion size and toppings for your pinsa</p>
            <a class="prc-stack-link" href="#contact">Start Building
                <svg width="21" height="18" aria-hidden="true" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12h25M16 2l10 10-10 10" />
                </svg>
            </a>
        </div>
    </div>
</section>
<script>
    (() => {
        const art = document.querySelector('#build .prc-stack-art');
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