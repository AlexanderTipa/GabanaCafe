document.addEventListener("DOMContentLoaded", function() {
    
    // --- 1. MENÚ MÓVIL (Drawer) ---
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileOverlay = document.getElementById('mobile-menu-overlay');
    const mobileDrawer = document.getElementById('mobile-menu-drawer');
    const closeBtn = document.getElementById('close-menu-btn');
    const allLinks = document.querySelectorAll('a[href^="#"]'); 

    function openMenu() {
        if (mobileOverlay && mobileDrawer) {
            mobileOverlay.classList.remove('opacity-0', 'pointer-events-none');
            mobileDrawer.classList.remove('translate-x-full');
        }
    }

    function closeMenu() {
        if (mobileOverlay && mobileDrawer) {
            mobileOverlay.classList.add('opacity-0', 'pointer-events-none');
            mobileDrawer.classList.add('translate-x-full');
        }
    }

    if (mobileBtn) mobileBtn.addEventListener('click', openMenu);
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    if (mobileOverlay) mobileOverlay.addEventListener('click', closeMenu);


    // --- 2. ANIMACIÓN SCROLL (OBSERVER) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // Se activa al ver el 10% del elemento
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach(el => observer.observe(el));


    // --- 3. SCROLL SUAVE MANUAL ---
    allLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                closeMenu(); // Cierra el menú si estaba abierto
                
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});