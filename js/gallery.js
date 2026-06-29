/* ==========================================================================
   Chaitanya Travels - Lightbox & Dynamic Filtering (gallery.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Gallery Filter System
    const filterButtons = document.querySelectorAll('.filter-btn');
    const filterItems = document.querySelectorAll('.gallery-item, .package-card-filterable');

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Toggle active button class
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const filterVal = button.getAttribute('data-filter');

                // Filter elements
                filterItems.forEach(item => {
                    const category = item.getAttribute('data-category') || '';
                    const tags = (item.getAttribute('data-tags') || '').split(',');

                    if (filterVal === 'all' || category === filterVal || tags.includes(filterVal)) {
                        item.style.display = '';
                        // Trigger entrance transition
                        item.style.opacity = '0';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transition = 'opacity 0.4s ease';
                        }, 50);
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // 2. Lightbox Modal Integration
    const galleryItems = document.querySelectorAll('.gallery-item, .lightbox-trigger');
    
    if (galleryItems.length > 0) {
        // Create Lightbox DOM elements dynamically if not already in HTML
        let lightbox = document.getElementById('lightbox-modal');
        
        if (!lightbox) {
            lightbox = document.createElement('div');
            lightbox.id = 'lightbox-modal';
            lightbox.className = 'lightbox-modal';
            lightbox.innerHTML = `
                <span class="lightbox-close">&times;</span>
                <span class="lightbox-arrow lightbox-arrow-left">&#10094;</span>
                <span class="lightbox-arrow lightbox-arrow-right">&#10095;</span>
                <div class="lightbox-content-wrap">
                    <img class="lightbox-img" src="" alt="Travel Moment">
                    <div class="lightbox-caption"></div>
                </div>
            `;
            document.body.appendChild(lightbox);
        }

        const lightboxImg = lightbox.querySelector('.lightbox-img');
        const lightboxCaption = lightbox.querySelector('.lightbox-caption');
        const closeBtn = lightbox.querySelector('.lightbox-close');
        const prevArrow = lightbox.querySelector('.lightbox-arrow-left');
        const nextArrow = lightbox.querySelector('.lightbox-arrow-right');
        
        let currentIdx = 0;
        let imagesList = [];

        // Build list of active image sources
        const rebuildActiveImagesList = () => {
            imagesList = [];
            galleryItems.forEach(item => {
                // Only include currently visible elements
                if (window.getComputedStyle(item).display !== 'none') {
                    const img = item.querySelector('img') || item;
                    const src = img.getAttribute('src') || item.getAttribute('data-src') || '';
                    const title = item.getAttribute('data-title') || img.getAttribute('alt') || 'Travel Memory';
                    imagesList.push({ src, title, el: item });
                }
            });
        };

        const showImage = (index) => {
            currentIdx = (index + imagesList.length) % imagesList.length;
            const activeImg = imagesList[currentIdx];
            
            if (activeImg) {
                lightboxImg.style.opacity = '0';
                setTimeout(() => {
                    lightboxImg.setAttribute('src', activeImg.src);
                    lightboxCaption.textContent = activeImg.title;
                    lightboxImg.style.opacity = '1';
                }, 200);
            }
        };

        // Bind clicks to triggers
        galleryItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                rebuildActiveImagesList();
                
                const img = item.querySelector('img') || item;
                const searchSrc = img.getAttribute('src') || item.getAttribute('data-src') || '';
                
                // Find matching index in list
                const idx = imagesList.findIndex(item => item.src === searchSrc);
                if (idx !== -1) {
                    currentIdx = idx;
                    showImage(currentIdx);
                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden'; // lock scroll
                }
            });
        });

        // Close triggers
        const closeLightbox = () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        };

        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-content-wrap')) {
                closeLightbox();
            }
        });

        // Prev / Next arrows
        prevArrow.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIdx - 1);
        });

        nextArrow.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIdx + 1);
        });

        // Keyboard Controls
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') showImage(currentIdx - 1);
            if (e.key === 'ArrowRight') showImage(currentIdx + 1);
        });
    }

    // 3. Dynamic package filtering inside packages.html via search query strings
    const applyQueryFilters = () => {
        const params = new URLSearchParams(window.location.search);
        const searchDest = params.get('dest');
        const searchCategory = params.get('category');
        const searchBudget = params.get('budget');
        
        if (searchDest || searchCategory || searchBudget) {
            // Apply Filters Sidebar options directly if page is packages.html
            const filterDestInput = document.getElementById('filter-dest');
            if (filterDestInput && searchDest) {
                filterDestInput.value = searchDest;
            }

            const filterBudgetSlider = document.getElementById('filter-budget');
            if (filterBudgetSlider && searchBudget) {
                filterBudgetSlider.value = searchBudget;
                const valueEl = document.getElementById('budget-value');
                if (valueEl) {
                    valueEl.textContent = `₹${parseInt(searchBudget).toLocaleString('en-IN')}`;
                }
            }

            // Perform initial filtering of package card items
            const cards = document.querySelectorAll('.package-card-filterable');
            cards.forEach(card => {
                const title = card.querySelector('.package-title')?.textContent.toLowerCase() || '';
                const bodyText = card.textContent.toLowerCase();
                const price = parseInt(card.getAttribute('data-price') || '0');
                const category = card.getAttribute('data-category') || '';
                
                let matchesDest = true;
                let matchesCategory = true;
                let matchesBudget = true;

                if (searchDest) {
                    matchesDest = title.includes(searchDest.toLowerCase()) || bodyText.includes(searchDest.toLowerCase());
                }
                
                if (searchCategory) {
                    matchesCategory = category.toLowerCase() === searchCategory.toLowerCase();
                }

                if (searchBudget) {
                    matchesBudget = price <= parseInt(searchBudget);
                }

                if (matchesDest && matchesCategory && matchesBudget) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        }
    };

    applyQueryFilters();
});
