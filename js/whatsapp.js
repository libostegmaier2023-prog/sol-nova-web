/**
 * whatsapp.js
 * Sol Nova Tecnología
 *
 * Expone la función global `contactWhatsApp(product)` que abre
 * WhatsApp Web con un mensaje pre-armado para el producto indicado.
 *
 * Usado por los botones "Consultar Disponibilidad" en la sección
 * de productos mediante el atributo onclick.
 */

(function (global) {
    'use strict';

    const PHONE_NUMBER = '56966435885';

    /**
     * Abre WhatsApp con un mensaje personalizado para el producto.
     * @param {string} product - Nombre del producto de interés.
     */
    function contactWhatsApp(product) {
        const message = `Hola Sol Nova, me interesa el equipo ${product}, ¿podrían darme más información?`;
        const encodedMessage = encodeURIComponent(message);
        const url = `https://wa.me/${PHONE_NUMBER}?text=${encodedMessage}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    }

    // Exponer al scope global para los handlers onclick del HTML
    global.contactWhatsApp = contactWhatsApp;

})(window);
