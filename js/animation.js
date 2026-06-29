/* ==========================================================================
   Chaitanya Travels - Dynamic Interactions & Scroll Reveals (animation.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll-Triggered Entrance Reveals (Intersection Observer)
    const animateElements = document.querySelectorAll(
        '.animate-fade, .animate-slide-up, .animate-slide-left, .animate-slide-right, .animate-zoom-in, .img-reveal-wrap'
    );

    if ('IntersectionObserver' in window && animateElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal');
                    
                    // Once animated, stop tracking this element
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15, // trigger when 15% of element is in viewport
            rootMargin: '0px 0px -50px 0px' // offset bottom triggers slightly
        });

        animateElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        animateElements.forEach(el => el.classList.add('reveal'));
    }

    // 2. Animated Statistics Counters
    const counterElements = document.querySelectorAll('.stat-number');
    
    if ('IntersectionObserver' in window && counterElements.length > 0) {
        const animateCounter = (el) => {
            const target = parseInt(el.getAttribute('data-target') || '0');
            const suffix = el.getAttribute('data-suffix') || '';
            const duration = 2000; // 2 seconds animation duration
            const startTime = performance.now();

            const updateNumber = (currentTime) => {
                const elapsedTime = currentTime - startTime;
                const progress = Math.min(elapsedTime / duration, 1);
                
                // Ease out quad function
                const easeProgress = progress * (2 - progress);
                
                const currentValue = Math.floor(easeProgress * target);
                
                // Format with local string separator
                el.textContent = currentValue.toLocaleString('en-IN') + suffix;

                if (progress < 1) {
                    requestAnimationFrame(updateNumber);
                } else {
                    el.textContent = target.toLocaleString('en-IN') + suffix;
                }
            };

            requestAnimationFrame(updateNumber);
        };

        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counterElements.forEach(el => counterObserver.observe(el));
    } else {
        // Fallback immediately showing values
        counterElements.forEach(el => {
            const target = el.getAttribute('data-target') || '0';
            const suffix = el.getAttribute('data-suffix') || '';
            el.textContent = parseInt(target).toLocaleString('en-IN') + suffix;
        });
    }

    // 3. Parallax Image Scrolling effect (Vanilla JS)
    const parallaxImages = document.querySelectorAll('.parallax-bg');
    if (parallaxImages.length > 0 && window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            parallaxImages.forEach(img => {
                const limit = img.parentElement.offsetTop + img.parentElement.offsetHeight;
                if (scrolled > img.parentElement.offsetTop - window.innerHeight && scrolled < limit) {
                    const yPos = -((scrolled - img.parentElement.offsetTop) * 0.15);
                    img.style.transform = `translateY(${yPos}px) scale(1.1)`;
                }
            });
        });
    }

    // 4. FAQ Accordion Expanding logic
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all FAQ items
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                });
                
                // Open selected item if it was closed
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }

    // 5. Magnet Hover Effect on CTAs
    const magnetButtons = document.querySelectorAll('.btn-primary, .btn-secondary, .theme-toggle-btn');
    if (magnetButtons.length > 0 && window.innerWidth > 1024) {
        magnetButtons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                // Pull elements slightly towards user cursor
                btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }
});
