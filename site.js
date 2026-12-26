document.addEventListener('DOMContentLoaded', () => {
    // Protection Script (Anti-Copy)
    document.addEventListener('contextmenu', event => event.preventDefault());
    document.onkeydown = function(e) {
        if (e.keyCode == 123) return false; // F12
        if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) return false;
        if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) return false;
        if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) return false;
    }

    // Carousel Logic (from donor code)
    const carousels = document.querySelectorAll('[data-sentry-component="CarouselContent"]');
    carousels.forEach((carouselWrapper, i) => {
        const track = carouselWrapper.querySelector(".carousel-track");
        if (!track) return;
        
        const container = carouselWrapper.closest('[role="region"]');
        if (!container) return;

        const btnPrev = container.querySelector('.carousel-prev');
        const btnNext = container.querySelector('.carousel-next');

        let offset = 0;
        const step = 260;
        const intervalMs = 4500;

        function scrollCarousel(dir = 1) {
            const maxOffset = track.scrollWidth - carouselWrapper.clientWidth;
            offset += dir * step;
            if (offset < 0) offset = 0;
            if (offset > maxOffset) offset = 0;
            track.style.transform = `translate3d(-${offset}px, 0, 0)`;
            track.style.transition = "transform 0.6s ease";
        }

        if (btnPrev) btnPrev.addEventListener("click", () => scrollCarousel(-1));
        if (btnNext) btnNext.addEventListener("click", () => scrollCarousel(1));

        let autoScroll = setInterval(scrollCarousel, intervalMs);
        carouselWrapper.addEventListener("mouseenter", () => clearInterval(autoScroll));
        carouselWrapper.addEventListener("mouseleave", () => {
            autoScroll = setInterval(scrollCarousel, intervalMs);
        });
    });
});
