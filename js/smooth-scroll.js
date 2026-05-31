/**
 * smooth-scroll.js
 * Sol Nova Tecnología
 *
 * Intercepta los clicks en todos los enlaces de anclaje internos (#)
 * y aplica scroll suave hacia la sección objetivo.
 */

(function () {
    'use strict';

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Ignorar hrefs que sean solo "#" (sin target)
            if (href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
})();
