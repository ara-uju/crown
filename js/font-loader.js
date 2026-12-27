let docReady = false;
document.addEventListener('DOMContentLoaded', function () {

    // Smooth scroll, driven by GSAP's ticker so Lenis and ScrollTrigger stay in step.
    // If either library failed to load, fall back to native scrolling.
    let lenis = null;
    if (window.Lenis && window.gsap && window.ScrollTrigger) {
        lenis = new Lenis();
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time) => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);
        lenis.stop();
    }

    const date = new Date();
    const hour = date.getHours();
    const min = date.getMinutes();

    document.querySelectorAll(".time").forEach((timeEl) => {
        timeEl.innerHTML = hour + ":" + min;
    });

    // PRELOADER
    // Wait for images and the main font, but never longer than MAX_WAIT:
    // a failed or slow asset must not keep the page hidden.
    const MAX_WAIT = 4000;

    const imagesReady = Promise.all([...document.images].map((img) => {
        if (img.complete) return;
        return new Promise((resolve) => {
            img.addEventListener("load", resolve, { once: true });
            img.addEventListener("error", resolve, { once: true });
        });
    }));

    const fontLink = document.querySelector('link[href*="fonts.googleapis.com/css2"]');
    const fontReady = new Promise((resolve) => {
        if (!fontLink || fontLink.media === "all") return resolve();
        fontLink.addEventListener("load", resolve, { once: true });
        fontLink.addEventListener("error", resolve, { once: true });
    }).then(() => document.fonts.load('1em "DM Serif Display"')).catch(() => {});

    const timeout = new Promise((resolve) => setTimeout(resolve, MAX_WAIT));

    Promise.race([Promise.all([imagesReady, fontReady]), timeout]).then(revealPage);

    function unlockPage() {
        document.querySelector(".preloader")?.remove();
        document.documentElement.classList.remove("no-overflow");
        lenis?.start();
    }

    function revealPage() {
        docReady = true;

        if (!window.gsap || !document.querySelector(".preloader")) {
            unlockPage();
            return;
        }

        window.preloaderLeaving = true; // tells the failsafe in index.html to stand down
        window.scroll({ top: 0, behavior: "instant" });
        window.ScrollTrigger?.refresh();

        gsap.timeline().to(".preloader", {
            opacity: 0,
            delay: .3,
            duration: .7,
            onComplete: unlockPage
        }).fromTo(".popup-container .popup-el", {
            yPercent: 100,
            opacity: 0
        }, {
            yPercent: 0,
            opacity: 1,
            delay: .4,
            stagger: .2,
            duration: .4,
            ease: "power3.out"
        }).to(".popup-container .popup-el", {
            delay: 2.5,
            yPercent: 100,
            opacity: 0,
            stagger: .08,
            duration: .4,
            ease: "power3.out"
        });
    }

}); // Doc loaded
