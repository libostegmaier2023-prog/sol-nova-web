/**
 * navbar.js
 * Sol Nova Tecnología
 *
 * Agrega/quita la clase `.scrolled` en el navbar cuando el usuario
 * hace scroll, activando el estilo de fondo más opaco.
 */

(function () {
    'use strict';

    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const SCROLL_THRESHOLD = 50;

    function onScroll() {
        if (window.scrollY > SCROLL_THRESHOLD) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
})();
