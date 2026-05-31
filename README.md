# Sol Nova Tecnología — Sitio Web

> Soluciones tecnológicas inteligentes y sustentables para personas y empresas.

## 🌐 Descripción

Sitio web institucional de **Sol Nova Tecnología**, empresa especializada en:
- Equipos computacionales reacondicionados con garantía
- Servicio técnico profesional (formateo, SSD, RAM, virus)
- Reciclaje y reacondicionamiento responsable de tecnología
- Soluciones empresariales (POS, redes, soporte mensual)

## 📁 Estructura del Proyecto

```
Pagina web/
├── index.html              ← Punto de entrada (HTML semántico puro)
├── .gitignore
├── README.md
│
├── assets/
│   └── logo_sol_sin_fondo.png   ← Logo corporativo (PNG transparente)
│
├── styles/
│   ├── main.css            ← Archivo maestro (@import de todos los módulos)
│   ├── variables.css       ← Design tokens y custom properties
│   ├── animations.css      ← @keyframes globales
│   ├── base.css            ← Reset, estilos globales, botones, utilidades
│   ├── navbar.css          ← Barra de navegación
│   ├── hero.css            ← Sección Hero
│   ├── stats.css           ← Sección Estadísticas
│   ├── services.css        ← Sección Servicios
│   ├── products.css        ← Sección Productos / Catálogo
│   ├── why-choose.css      ← Sección "Por qué elegirnos"
│   ├── contact.css         ← Sección Contacto
│   ├── footer.css          ← Pie de página
│   └── whatsapp.css        ← Botón flotante de WhatsApp
│
└── js/
    ├── whatsapp.js         ← Función contactWhatsApp() para productos
    ├── navbar.js           ← Efecto scroll del navbar
    ├── smooth-scroll.js    ← Scroll suave en enlaces de anclaje
    └── animations.js       ← IntersectionObserver para fade-in
```

## 🚀 Cómo abrir el sitio

Este proyecto **no requiere servidor ni build tools**. Simplemente abre `index.html` en tu navegador:

```
Doble click en index.html  →  Se abre directamente en el navegador
```

O desde la terminal:
```bash
# Windows
start index.html

# macOS
open index.html
```

## 🎨 Sistema de Diseño

| Token | Valor |
|---|---|
| `--color-primary` | `#00D9FF` (Cian brillante) |
| `--color-accent` | `#00FFAA` (Verde neón) |
| `--color-bg` | `#0B0E1A` (Azul muy oscuro) |
| `--color-bg-card` | `#1A202C` (Card oscura) |
| `--font-family` | Inter (Google Fonts) |

## 📱 Estrategia CSS

- **Mobile-First**: estilos base para `320px+`
- Escala con `@media (min-width: 768px)` → Tablet
- Escala con `@media (min-width: 1024px)` → Desktop
- Sin frameworks CSS, Vanilla CSS puro

## 📞 Contacto Sol Nova

| Canal | Dato |
|---|---|
| WhatsApp | +56 9 6643 5885 |
| Email | solnova.ecotech@gmail.com |
| Dirección | Lima 946, San Bernardo (solo con cita previa) |

## 📄 Licencia

© 2025 Sol Nova Tecnología. Todos los derechos reservados.
