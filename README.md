# Iglesia Comunidad Vida — Sitio Web Oficial

Sitio web oficial de la **Iglesia Comunidad Vida**, ubicada en Santiago del Monte, San Diego, La Unión, Cartago, Costa Rica.

> "No se trata de mí, se trata de Jesús! No se trata de mí, se trata de los demás!"

---

## Stack Tecnológico

| Tecnología | Versión | Propósito |
|-----------|---------|-----------|
| React | 18.x | UI Framework |
| Vite | 5.x | Build tool |
| Tailwind CSS | 3.x | Estilos utilitarios |
| React Router DOM | 6.x | Navegación |
| React Helmet Async | 2.x | SEO dinámico |

---

## Requisitos Previos

- **Node.js** v18 o superior
- **npm** v9 o superior (o pnpm / yarn)

---

## Instalación y Desarrollo

```bash
# 1. Clonar el repositorio
git clone https://github.com/4peacenfreedom/iglesia-comunidad-vida-web.git
cd iglesia-comunidad-vida-web

# 2. Instalar dependencias
npm install

# 3. Copiar variables de entorno (ajustar valores reales)
cp .env.example .env

# 4. Iniciar servidor de desarrollo
npm run dev
```

El sitio estará disponible en `http://localhost:5173`

---

## Scripts Disponibles

```bash
npm run dev       # Servidor de desarrollo con HMR
npm run build     # Build de producción en /dist
npm run preview   # Preview del build de producción
npm run lint      # Linter ESLint
```

---

## Estructura del Proyecto

```
iglesia-comunidad-vida-web/
├── public/
│   └── favicon.svg              # Favicon (reemplazar con logo real)
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx       # Barra de navegación fija con hamburger menu
│   │   │   └── Footer.jsx       # Pie de página con redes sociales
│   │   ├── sections/
│   │   │   ├── Hero.jsx         # Sección hero con CTA
│   │   │   ├── Eventos.jsx      # Grid de eventos con filtros
│   │   │   ├── CenaComunidad.jsx # Sección destacada cena comunitaria
│   │   │   ├── VideoEnVivo.jsx  # Transmisión en vivo Facebook
│   │   │   └── Ubicacion.jsx    # Mapa, contacto y formulario
│   │   └── ui/
│   │       ├── Button.jsx       # Botón reutilizable (variantes: primary, secondary, outline)
│   │       ├── Card.jsx         # Card con subcomponentes Image y Body
│   │       └── SectionTitle.jsx # Título de sección con línea decorativa
│   ├── pages/
│   │   └── Home.jsx             # Página principal (orquesta todas las secciones)
│   ├── assets/                  # Imágenes y recursos estáticos
│   ├── App.jsx                  # Componente raíz con Router y layout
│   ├── main.jsx                 # Punto de entrada con providers
│   └── index.css                # Estilos globales + Tailwind
├── index.html                   # HTML con meta tags SEO y Schema.org JSON-LD
├── tailwind.config.js           # Configuración de Tailwind con colores personalizados
├── vite.config.js               # Configuración de Vite
├── postcss.config.js            # Configuración de PostCSS
├── .env.example                 # Variables de entorno de ejemplo
└── package.json
```

---

## Paleta de Colores

| Color | Hex | Clase Tailwind | Uso |
|-------|-----|----------------|-----|
| Verde oscuro | `#1a5c2e` | `verde-600` | Principal, Navbar, botones secondary |
| Dorado | `#c9922a` | `dorado-500` | Acentos, botones primary, líneas decorativas |
| Crema | `#faf3e0` | `crema` | Fondos cálidos (Cena Comunitaria) |

---

## Accesibilidad

Este sitio implementa WCAG 2.1 Level AA:
- `lang="es-CR"` en el `<html>`
- Skip-to-main-content link
- `aria-label` y `aria-labelledby` en secciones
- Focus visible en todos los elementos interactivos
- Contraste mínimo 4.5:1 en texto
- Imágenes con `alt` descriptivo en español
- Formulario con `aria-required` y `aria-describedby`

---

## Guía de Personalización (para el pastor/administrador)

### Contenido que DEBES actualizar antes de publicar:

| Archivo | Qué cambiar |
|---------|------------|
| `index.html` | URL canónica, imágenes OG, datos del Schema.org |
| `src/components/sections/VideoEnVivo.jsx` | `FACEBOOK_PAGE_ID` con el ID real de la página |
| `src/components/sections/VideoEnVivo.jsx` | `YOUTUBE_CHANNEL_URL` con la URL real del canal |
| `src/components/sections/Ubicacion.jsx` | Horarios reales de cada servicio |
| `src/components/sections/CenaComunidad.jsx` | Horario real de la cena comunitaria |
| `src/components/layout/Footer.jsx` | URLs reales de redes sociales |
| `src/components/sections/Hero.jsx` | Imagen de fondo real (ver comentarios en el archivo) |
| `src/components/sections/CenaComunidad.jsx` | Foto real de la cena comunitaria |
| Todos los eventos en `Eventos.jsx` | Datos reales de fechas y descripciones |

### Imágenes necesarias:

| Imagen | Dimensiones | Ruta sugerida |
|--------|-------------|--------------|
| Hero (fondo) | 1920×1080px, WebP | `src/assets/hero-bg.webp` |
| Cena Comunitaria | 800×600px, WebP | `src/assets/cena-comunitaria.webp` |
| Open Graph | 1200×630px, JPG | `public/og-image.jpg` |
| Foto evento (×6) | 600×400px, WebP | `src/assets/eventos/` |
| Favicon | SVG o PNG 32×32 | `public/favicon.svg` |

---

## Roadmap de Sprints

### Sprint 1 ✅ (actual)
- [x] Proyecto base React + Vite + Tailwind
- [x] Navbar responsivo con hamburger menu
- [x] Hero section con animaciones
- [x] Sección de Próximos Eventos con filtros
- [x] Sección Cena Comunitaria (diseño narrativo)
- [x] Sección Transmisión en Vivo (Facebook embed)
- [x] Sección Ubicación con mapa real + formulario de contacto
- [x] Footer con redes sociales
- [x] SEO completo + Schema.org
- [x] Accesibilidad WCAG 2.1 AA

### Sprint 2 (planificado)
- [ ] Base de datos Supabase (eventos reales desde CMS)
- [ ] Panel de administración para el pastor
- [ ] Galería de fotos con Cloudinary
- [ ] Páginas de Ministerios y Sermones
- [ ] Blog básico

### Sprint 3 (planificado)
- [ ] Formulario de contacto con Resend (envío real de correos)
- [ ] Inscripción a eventos con confirmación por correo
- [ ] Integración WhatsApp Business API

### Sprint 4 (planificado)
- [ ] Área de miembros (autenticación con Supabase Auth)
- [ ] Sección de donaciones
- [ ] Notificaciones push de eventos
- [ ] PWA (Progressive Web App)

---

## Despliegue en Vercel

1. Conectar el repositorio de GitHub a Vercel
2. Framework preset: **Vite**
3. Build command: `npm run build`
4. Output directory: `dist`
5. Agregar variables de entorno desde `.env.example`

---

## Licencia

Todos los derechos reservados © 2025 Iglesia Comunidad Vida · Cartago, Costa Rica.
