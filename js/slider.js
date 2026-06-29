/* ==========================================================================
   Chaitanya Travels - Slider & Carousels (slider.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Hero Image Slider Logic
    const heroSlides = document.querySelectorAll('.hero-slide');
    const prevBtn = document.querySelector('.slider-arrow-prev');
    const nextBtn = document.querySelector('.slider-arrow-next');
    const dotsContainer = document.querySelector('.slider-dots');
    
    if (heroSlides.length > 0) {
        let currentSlideIdx = 0;
        let slideInterval;
        const slideDuration = 6000; // 6 seconds auto-rotate

        // Create dot navigation indicator elements dynamically
        heroSlides.forEach((_, idx) => {
            const dot = document.createElement('div');
            dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
            dot.setAttribute('data-index', idx);
            if (dotsContainer) dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.slider-dot');

        const changeSlide = (newIdx) => {
            // Remove active classes
            heroSlides[currentSlideIdx].classList.remove('active');
            if (dots.length > 0) dots[currentSlideIdx].classList.remove('active');

            // Set new active slide
            currentSlideIdx = (newIdx + heroSlides.length) % heroSlides.length;
            
            heroSlides[currentSlideIdx].classList.add('active');
            if (dots.length > 0) dots[currentSlideIdx].classList.add('active');
        };

        const startSlideShow = () => {
            slideInterval = setInterval(() => {
                changeSlide(currentSlideIdx + 1);
            }, slideDuration);
        };

        const resetInterval = () => {
            clearInterval(slideInterval);
            startSlideShow();
        };

        // Navigation controls
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                changeSlide(currentSlideIdx + 1);
                resetInterval();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                changeSlide(currentSlideIdx - 1);
                resetInterval();
            });
        }

        if (dots.length > 0) {
            dots.forEach(dot => {
                dot.addEventListener('click', (e) => {
                    const index = parseInt(e.target.getAttribute('data-index'));
                    changeSlide(index);
                    resetInterval();
                });
            });
        }

        // Initialize slideshow
        startSlideShow();
    }

    // 2. Testimonials Carousel Slider
    const testimonialsTrack = document.querySelector('.testimonials-track');
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const testimonialDotsContainer = document.querySelector('.testimonials-dots');

    if (testimonialsTrack && testimonialSlides.length > 0) {
        let activeIdx = 0;
        let startX = 0;
        let isSwiping = false;

        // Generate Nav Dots
        testimonialSlides.forEach((_, idx) => {
            const dot = document.createElement('div');
            dot.className = `testimonial-dot ${idx === 0 ? 'active' : ''}`;
            dot.setAttribute('data-index', idx);
            if (testimonialDotsContainer) testimonialDotsContainer.appendChild(dot);
        });

        const testDots = document.querySelectorAll('.testimonial-dot');

        const showTestimonial = (index) => {
            testDots[activeIdx].classList.remove('active');
            activeIdx = (index + testimonialSlides.length) % testimonialSlides.length;
            
            // Slide track horizontally
            testimonialsTrack.style.transform = `translateX(-${activeIdx * 100}%)`;
            testDots[activeIdx].classList.add('active');
        };

        testDots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const targetIdx = parseInt(e.target.getAttribute('data-index'));
                showTestimonial(targetIdx);
            });
        });

        // Touch Swipe integration for mobile devices
        testimonialsTrack.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isSwiping = true;
        }, { passive: true });

        testimonialsTrack.addEventListener('touchmove', (e) => {
            if (!isSwiping) return;
            const diffX = startX - e.touches[0].clientX;
            
            // Limit swipe sensitivity threshold
            if (Math.abs(diffX) > 60) {
                if (diffX > 0) {
                    showTestimonial(activeIdx + 1);
                } else {
                    showTestimonial(activeIdx - 1);
                }
                isSwiping = false;
            }
        }, { passive: true });

        testimonialsTrack.addEventListener('touchend', () => {
            isSwiping = false;
        });

        // Auto transition testimonials every 5 seconds
        setInterval(() => {
            showTestimonial(activeIdx + 1);
        }, 5000);
    }
});
