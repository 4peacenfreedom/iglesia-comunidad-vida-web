import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

/** Ícono de cruz dorada para el logo */
const CruzIcon = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="13" y="2" width="6" height="28" rx="2" fill="#c9922a" />
    <rect x="4" y="10" width="24" height="6" rx="2" fill="#c9922a" />
  </svg>
)

const navLinks = [
  { href: '#inicio',           label: 'Inicio' },
  { href: '#eventos',          label: 'Eventos' },
  { href: '#cena-comunitaria', label: 'Cena Comunitaria' },
  { href: '#en-vivo',          label: 'En Vivo' },
  { href: '#ubicacion',        label: 'Ubicación' },
  { href: '#contacto',         label: 'Contacto' },
]

/**
 * Navbar — Barra de navegación fija con estado de scroll y menú hamburguesa
 * - Se vuelve compacta y añade sombra/blur al hacer scroll
 * - Menú hamburguesa animado en mobile
 * - aria-labels en todos los elementos interactivos
 */
const Navbar = () => {
  const [isScrolled, setIsScrolled]     = useState(false)
  const [menuOpen, setMenuOpen]         = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')
  const location = useLocation()

  // Detectar scroll para compactar el Navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Cerrar menú al cambiar de ruta
  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  // Cerrar menú al presionar Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Bloquear scroll del body cuando el menú está abierto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    // Scroll suave a la sección
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        className={[
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-verde-700/95 backdrop-blur-sm shadow-lg py-2'
            : 'bg-verde-700 py-3 md:py-4',
        ].join(' ')}
        role="banner"
      >
        <div className="container-icv flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dorado-400 rounded-md"
            aria-label="Iglesia Comunidad Vida — Ir al inicio"
          >
            <CruzIcon className="w-8 h-8 flex-shrink-0 group-hover:scale-110 transition-transform duration-200" />
            <div className="leading-tight">
              <span className="block font-display font-bold text-white text-base md:text-lg leading-none">
                Comunidad Vida
              </span>
              <span className="block text-dorado-300 text-xs tracking-wide">
                Iglesia
              </span>
            </div>
          </Link>

          {/* Navegación desktop */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className="px-3 py-2 text-sm font-medium text-green-100 hover:text-white hover:bg-verde-600 rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dorado-400"
                aria-label={`Ir a ${link.label}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA desktop + botón hamburguesa */}
          <div className="flex items-center gap-3">
            {/* Botón CTA — visible desde md */}
            <a
              href="#contacto"
              onClick={() => handleNavClick('#contacto')}
              className="hidden md:inline-flex items-center gap-2 bg-dorado-500 hover:bg-dorado-400 text-white font-semibold px-4 py-2 rounded-md text-sm transition-colors duration-200 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="Únete a nuestra comunidad"
            >
              Únete a nosotros
            </a>

            {/* Botón hamburguesa — visible hasta lg */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 rounded-md text-white hover:bg-verde-600 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dorado-400"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            >
              {/* Animación de hamburguesa → X */}
              <span
                className={[
                  'block w-5 h-0.5 bg-current rounded transition-all duration-300 origin-center',
                  menuOpen ? 'rotate-45 translate-y-2' : '',
                ].join(' ')}
              />
              <span
                className={[
                  'block w-5 h-0.5 bg-current rounded transition-all duration-300',
                  menuOpen ? 'opacity-0 scale-x-0' : '',
                ].join(' ')}
              />
              <span
                className={[
                  'block w-5 h-0.5 bg-current rounded transition-all duration-300 origin-center',
                  menuOpen ? '-rotate-45 -translate-y-2' : '',
                ].join(' ')}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Menú mobile — overlay */}
      <div
        id="menu-mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        className={[
          'lg:hidden fixed inset-0 z-40 transition-all duration-300',
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0',
        ].join(' ')}
      >
        {/* Fondo oscuro */}
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />

        {/* Panel de navegación */}
        <nav
          className={[
            'absolute top-0 right-0 h-full w-72 max-w-[90vw] bg-verde-700 shadow-2xl',
            'flex flex-col pt-20 pb-8 px-6 gap-1',
            'transition-transform duration-300',
            menuOpen ? 'translate-x-0' : 'translate-x-full',
          ].join(' ')}
          aria-label="Menú de navegación mobile"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => handleNavClick(link.href)}
              className="block px-4 py-3 text-base font-medium text-green-100 hover:text-white hover:bg-verde-600 rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dorado-400"
            >
              {link.label}
            </a>
          ))}

          <div className="mt-4 pt-4 border-t border-verde-500">
            <a
              href="#contacto"
              onClick={() => handleNavClick('#contacto')}
              className="block w-full text-center bg-dorado-500 hover:bg-dorado-400 text-white font-semibold px-4 py-3 rounded-md transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Únete a nosotros
            </a>
          </div>
        </nav>
      </div>

      {/* Espacio reservado para que el contenido no quede debajo del navbar fijo */}
      <div className="h-[56px] md:h-[64px] lg:h-[72px]" aria-hidden="true" />
    </>
  )
}

export default Navbar
