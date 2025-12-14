// Perspective Zoom Scroll Effect with GSAP
(function() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        // Register ScrollTrigger
        gsap.registerPlugin(ScrollTrigger);

        // Zoom animation timeline
        const zoomTl = gsap.timeline({
            scrollTrigger: {
                trigger: ".zoom-container",
                start: "top top",
                end: "+=200%",
                pin: true,
                scrub: 1,
                markers: false
            }
        });

        // Animate layer 3 items
        zoomTl.to(".zoom-item[data-layer='3']", {
            opacity: 1,
            z: 800,
            scale: 1.2,
            ease: "power1.inOut",
            duration: 1
        }, 0);

        // Animate layer 2 items
        zoomTl.to(".zoom-item[data-layer='2']", {
            opacity: 1,
            z: 600,
            scale: 1.15,
            ease: "power1.inOut",
            duration: 1
        }, 0);

        // Animate layer 1 items
        zoomTl.to(".zoom-item[data-layer='1']", {
            opacity: 1,
            z: 400,
            scale: 1.1,
            ease: "power1.inOut",
            duration: 1
        }, 0);

        // Animate heading
        zoomTl.to(".heading", {
            opacity: 1,
            z: 50,
            ease: "power1.inOut",
            duration: 1
        }, 0);

        // Smooth scroll with Lenis
        if (typeof Lenis !== 'undefined') {
            const lenis = new Lenis({
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smooth: true
            });

            function raf(time) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }

            requestAnimationFrame(raf);

            // Connect Lenis to GSAP ScrollTrigger
            lenis.on('scroll', ScrollTrigger.update);
            
            gsap.ticker.add((time) => {
                lenis.raf(time * 1000);
            });
            
            gsap.ticker.lagSmoothing(0);
        }
    }
})();
