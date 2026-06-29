/* ==========================================================================
   Chaitanya Travels - Core JavaScript (main.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Page Loader Hide
    const loaderScreen = document.getElementById('loader-screen');
    if (loaderScreen) {
        window.addEventListener('load', () => {
            loaderScreen.style.opacity = '0';
            setTimeout(() => {
                loaderScreen.style.display = 'none';
            }, 500);
        });
        
        // Fallback in case load event already fired or is slow
        setTimeout(() => {
            if (loaderScreen.style.opacity !== '0') {
                loaderScreen.style.opacity = '0';
                setTimeout(() => {
                    loaderScreen.style.display = 'none';
                }, 500);
            }
        }, 3000);
    }

    // 2. Sticky Navbar & Scroll Progress & Back to Top Toggle
    const navbar = document.querySelector('.navbar-wrapper');
    const backToTopBtn = document.querySelector('.floating-btn-top');
    const scrollBar = document.querySelector('.scroll-progress-bar');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Sticky Nav logic
        if (navbar) {
            if (scrollTop > 50) {
                navbar.classList.add('sticky');
            } else {
                navbar.classList.remove('sticky');
            }
        }

        // Back to Top button visibility
        if (backToTopBtn) {
            if (scrollTop > 300) {
                backToTopBtn.classList.add('active');
            } else {
                backToTopBtn.classList.remove('active');
            }
        }

        // Scroll Progress Bar calculation
        if (scrollBar && docHeight > 0) {
            const scrolledPercentage = (scrollTop / docHeight) * 100;
            scrollBar.style.width = scrolledPercentage + '%';
        }
    });

    // Smooth scroll for Back to Top button
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 3. Mobile Navigation Menu Toggle & Expandable Submenus
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            // Toggle body scroll to prevent background scroll when menu open
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && 
                !navMenu.contains(e.target) && 
                !mobileToggle.contains(e.target)) {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Expandable Submenus in mobile view
        const dropDowns = document.querySelectorAll('.nav-item-dropdown');
        dropDowns.forEach(dropdown => {
            const link = dropdown.querySelector('.nav-link');
            
            link.addEventListener('click', (e) => {
                // Only run accordion behaviour below 768px screen width
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    dropdown.classList.toggle('active');
                    
                    // Close other dropdowns
                    dropDowns.forEach(otherDropdown => {
                        if (otherDropdown !== dropdown) {
                            otherDropdown.classList.remove('active');
                        }
                    });
                }
            });
        });
        
        // Mega menu toggle in mobile
        const megaMenuParent = document.querySelector('.has-mega-menu');
        if (megaMenuParent) {
            const megaLink = megaMenuParent.querySelector('.nav-link');
            megaLink.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    megaMenuParent.classList.toggle('active');
                }
            });
        }
    }

    // 4. Dark/Light Theme Switcher
    const themeBtn = document.querySelector('.theme-toggle-btn');
    
    // Set default icons inside toggle button (SVG indicators)
    const setToggleIcon = (isDark) => {
        if (themeBtn) {
            themeBtn.innerHTML = isDark 
                ? `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`
                : `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-moon"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
        }
    };

    // Check saved theme or system preference
    const currentTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    let isDarkMode = currentTheme === 'dark' || (!currentTheme && systemPrefersDark);
    
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
    setToggleIcon(isDarkMode);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            isDarkMode = !isDarkMode;
            if (isDarkMode) {
                document.body.classList.add('dark-mode');
                localStorage.setItem('theme', 'dark');
            } else {
                document.body.classList.remove('dark-mode');
                localStorage.setItem('theme', 'light');
            }
            setToggleIcon(isDarkMode);
        });
    }

    // 5. Toast Messages helper
    window.showToast = (message, type = 'success') => {
        // Remove existing toast if visible
        const oldToast = document.querySelector('.toast-msg');
        if (oldToast) oldToast.remove();

        const toast = document.createElement('div');
        toast.className = `toast-msg toast-msg-${type}`;
        
        const iconSvg = type === 'success' 
            ? `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
            : `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ea580c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;

        toast.innerHTML = `
            ${iconSvg}
            <span>${message}</span>
        `;
        document.body.appendChild(toast);

        // Force repaint
        toast.offsetHeight;
        toast.classList.add('active');

        setTimeout(() => {
            toast.classList.remove('active');
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    };

    // 6. Navigation active link check based on page name
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && currentPath.includes(href)) {
            link.classList.add('active');
        } else if (href === 'index.html' && (currentPath === '/' || currentPath.endsWith('index.html') || currentPath === '')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});
