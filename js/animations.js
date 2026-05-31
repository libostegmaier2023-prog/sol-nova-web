/**
 * animations.js
 * Sol Nova Tecnología
 *
 * Utiliza IntersectionObserver para animar las tarjetas de servicio,
 * producto y features cuando entran en el viewport.
 *
 * Los elementos arrancan ocultos (opacity: 0, translateY: 20px) y
 * hacen fade-in al volverse visibles.
 */

(function () {
    'use strict';

    // Verificar soporte del navegador
    if (!('IntersectionObserver' in window)) return;

    const OBSERVER_OPTIONS = {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                // Dejar de observar una vez animado
                observer.unobserve(entry.target);
            }
        });
    }, OBSERVER_OPTIONS);

    /** Aplica estado inicial y registra el elemento para observación */
    function registerElement(el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    }

    document
        .querySelectorAll('.service-card, .product-card, .feature-item, .stat-item')
        .forEach(registerElement);
})();
