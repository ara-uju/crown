document.addEventListener('DOMContentLoaded', function () {
    const loopDuration = 10;

    // Build each marquee once, the first time its section is visible,
    // then only pause/resume it as the section leaves/enters the screen.
    function marqueeWhileVisible(sectionSelector, createAnimation) {
        let animation = null;

        new IntersectionObserver((entries) => {
            const visible = entries[entries.length - 1].isIntersecting;

            if (visible && !animation) {
                animation = createAnimation();
            } else if (animation) {
                animation.paused(!visible);
            }
        }).observe(document.querySelector(sectionSelector));
    }

    marqueeWhileVisible(".vertical-scroller-section", () => {
        const textWidth = document.querySelector(".scroller-container .text").offsetWidth;

        return gsap.fromTo(".scroller-container .text", {
            x: textWidth + 10
        }, {
            x: -textWidth + 10,
            duration: 60,
            ease: "none",
            repeat: -1
        });
    });

    marqueeWhileVisible(".footer-section-upper", () => {
        const textWidth = document.querySelector(".window-layer .marquee .text").offsetWidth + 10;

        return gsap.timeline().fromTo(".horizontal .marquee .text", {
            x: -textWidth
        }, {
            x: "+=" + textWidth,
            duration: loopDuration,
            ease: "none",
            repeat: -1
        }).fromTo(".vertical .marquee .text", {
            x: -textWidth
        }, {
            x: "+=" + textWidth,
            duration: loopDuration + 1,
            ease: "none",
            repeat: -1
        }, "<");
    });
});
