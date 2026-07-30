/* ============================================
   TESLA CLONE — NAVBAR BEHAVIOR
   ============================================
   Handles:
   1. Mega-menu hover open/close with delay
   2. Scroll-based navbar background change
   
   Used on pages with the full transparent navbar
   (index, model_x, model_y, powerwall, megapack).
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.querySelector('.navbar');
    const megaMenus = document.querySelectorAll('.mega-menu');
    const menuIds = ['vehicles', 'energy', 'charging'];
    let hoverTimer = null;

    /* ---- Mega-Menu Hover Logic ---- */
    menuIds.forEach(function (menuId) {
        const navTrigger = document.getElementById('nav-' + menuId);
        const menuPanel = document.getElementById(menuId + '-menu');

        if (!navTrigger || !menuPanel) return;

        const openMenu = function () {
            clearTimeout(hoverTimer);
            megaMenus.forEach(function (m) { m.style.display = 'none'; });
            menuPanel.style.display = 'block';
            if (navbar) navbar.classList.add('menu-open');
        };

        const closeMenu = function () {
            hoverTimer = setTimeout(function () {
                menuPanel.style.display = 'none';
                if (navbar) navbar.classList.remove('menu-open');
            }, 50);
        };

        navTrigger.addEventListener('mouseenter', openMenu);
        navTrigger.addEventListener('mouseleave', closeMenu);
        menuPanel.addEventListener('mouseenter', function () { clearTimeout(hoverTimer); });
        menuPanel.addEventListener('mouseleave', closeMenu);
    });

    /* ---- Scroll-based Navbar Background ---- */
    if (navbar) {
        window.addEventListener('scroll', function () {
            if (navbar.classList.contains('menu-open')) return;

            if (window.scrollY > 50) {
                navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.6)';
                navbar.style.backdropFilter = 'blur(10px)';
            } else {
                navbar.style.backgroundColor = 'transparent';
                navbar.style.backdropFilter = 'none';
            }
        });
    }
});
