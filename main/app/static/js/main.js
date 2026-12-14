(function () {
    'use strict';
    const slidesContainer = document.getElementById('slides');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsWrap = document.getElementById('sliderDots');

    if (slidesContainer && slides.length > 0) {
        let currentIndex = 0;
        const totalSlides = slides.length;
        let autoplayTimer = null;
        const dots = [];
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('button');
            dot.addEventListener('click', () => { goToSlide(i); resetAutoplay(); });
            dotsWrap.appendChild(dot);
            dots.push(dot);
        }
        function updateDots() { dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex)); }
        function goToSlide(index) {
            if (index < 0) index = totalSlides - 1;
            if (index >= totalSlides) index = 0;
            currentIndex = index;
            slidesContainer.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
            updateDots();
        }
        prevBtn.addEventListener('click', () => { goToSlide(currentIndex - 1); resetAutoplay(); });
        nextBtn.addEventListener('click', () => { goToSlide(currentIndex + 1); resetAutoplay(); });
        function startAutoplay() { autoplayTimer = setInterval(() => goToSlide(currentIndex + 1), 6000); }
        function resetAutoplay() { clearInterval(autoplayTimer); startAutoplay(); }
        goToSlide(0);
        startAutoplay();
        document.getElementById('slider').addEventListener('mouseenter', () => clearInterval(autoplayTimer));
        document.getElementById('slider').addEventListener('mouseleave', startAutoplay);
    }

    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) backToTop.classList.add('show');
            else backToTop.classList.remove('show');
        });
        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
})();