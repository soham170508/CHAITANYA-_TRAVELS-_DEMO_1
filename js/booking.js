/* ==========================================================================
   Chaitanya Travels - Booking & Search Integration (booking.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Home Search Redirect to Packages page
    const searchForm = document.querySelector('.search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const destination = document.getElementById('search-dest')?.value || '';
            const travelDate = document.getElementById('search-date')?.value || '';
            const travelers = document.getElementById('search-travelers')?.value || '';
            const budget = document.getElementById('search-budget')?.value || '';
            
            // Build query parameters
            const params = new URLSearchParams();
            if (destination) params.append('dest', destination);
            if (travelDate) params.append('date', travelDate);
            if (travelers) params.append('travelers', travelers);
            if (budget) params.append('budget', budget);

            // Redirect to packages page with search parameters
            window.location.href = `packages.html?${params.toString()}`;
        });
    }

    // 2. Budget slider sync in packages.html (if present)
    const budgetSlider = document.getElementById('filter-budget');
    const budgetValue = document.getElementById('budget-value');
    if (budgetSlider && budgetValue) {
        budgetSlider.addEventListener('input', (e) => {
            budgetValue.textContent = `₹${parseInt(e.target.value).toLocaleString('en-IN')}`;
        });
    }

    // 3. Simple Destination Autocomplete Mock list
    const destInput = document.getElementById('search-dest');
    if (destInput) {
        const locations = [
            'Goa', 'Kashmir', 'Kerala', 'Rajasthan', 'Himachal', 'Andaman', 'Ladakh', 'North East',
            'Dubai', 'Thailand', 'Singapore', 'Malaysia', 'Bali', 'Maldives', 'Switzerland', 'Paris'
        ];

        // Create suggest list wrapper
        const wrapper = document.createElement('div');
        wrapper.className = 'autocomplete-suggestions';
        wrapper.style.position = 'absolute';
        wrapper.style.top = '100%';
        wrapper.style.left = '0';
        wrapper.style.width = '100%';
        wrapper.style.background = 'var(--bg-pure)';
        wrapper.style.border = '1px solid var(--border-color)';
        wrapper.style.borderRadius = '0 0 8px 8px';
        wrapper.style.boxShadow = 'var(--shadow-md)';
        wrapper.style.zIndex = '99';
        wrapper.style.display = 'none';
        wrapper.style.maxHeight = '200px';
        wrapper.style.overflowY = 'auto';
        
        destInput.parentElement.appendChild(wrapper);

        destInput.addEventListener('input', (e) => {
            const val = e.target.value.toLowerCase();
            wrapper.innerHTML = '';
            
            if (!val) {
                wrapper.style.display = 'none';
                return;
            }

            const matches = locations.filter(loc => loc.toLowerCase().includes(val));
            
            if (matches.length === 0) {
                wrapper.style.display = 'none';
                return;
            }

            wrapper.style.display = 'block';
            matches.forEach(match => {
                const div = document.createElement('div');
                div.textContent = match;
                div.style.padding = '10px 12px';
                div.style.cursor = 'pointer';
                div.style.fontSize = '14px';
                
                div.addEventListener('mouseover', () => {
                    div.style.background = 'var(--bg-section)';
                });
                div.addEventListener('mouseout', () => {
                    div.style.background = 'transparent';
                });
                
                div.addEventListener('click', () => {
                    destInput.value = match;
                    wrapper.style.display = 'none';
                });
                
                wrapper.appendChild(div);
            });
        });

        // Hide autocomplete when clicking elsewhere
        document.addEventListener('click', (e) => {
            if (e.target !== destInput) {
                wrapper.style.display = 'none';
            }
        });
    }

    // 4. Booking Modal trigger handlers
    const setupBookingTriggers = () => {
        const bookNowButtons = document.querySelectorAll('.btn-book-now');
        bookNowButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const packageTitle = btn.getAttribute('data-package') || 'Custom Holiday';
                const packagePrice = btn.getAttribute('data-price') || '';
                
                // Show booking toast or prompt
                if (window.showToast) {
                    window.showToast(`Selected Package: ${packageTitle}. Redirecting to contact page for booking...`, 'success');
                }
                
                // Save selected package info in sessionStorage to pre-fill contact form
                sessionStorage.setItem('selected_package', packageTitle);
                
                // Redirect to contact page after small delay
                setTimeout(() => {
                    window.location.href = `contact.html?package=${encodeURIComponent(packageTitle)}`;
                }, 1500);
            });
        });
    };

    setupBookingTriggers();

    // Expose dynamic updates in case scripts load out of order
    window.initBookingTriggers = setupBookingTriggers;
});
