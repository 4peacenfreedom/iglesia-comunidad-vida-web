import { useEffect, useRef, useState } from 'react'
import Button from '../ui/Button'

/**
 * Hero — Sección principal de bienvenida con overlay verde, animaciones de entrada
 * y un indicador de scroll animado.
 *
 * TODO: Reemplazar el fondo placeholder con una foto real de la iglesia/comunidad.
 * Dimensiones recomendadas: 1920x1080px, optimizada en WebP.
 * La imagen debe ir en: src/assets/hero-bg.jpg (o .webp)
 */
const Hero = () => {
  const [visible, setVisible] = useState(false)
  const heroRef = useRef(null)

  // Activar animaciones al montar el componente
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const handleScrollDown = () => {
    const nextSection = document.getElementById('eventos')
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="inicio"
      ref={heroRef}
      aria-labelledby="hero-titulo"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
    >
      {/* ── Fondo ── */}
      {/*
        REEMPLAZAR ESTA DIV con una imagen real de la iglesia.
        Ejemplo con imagen local:
          <img
            src="/src/assets/hero-bg.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
          />
        Asegúrate de que el overlay verde se mantenga para la legibilidad del texto.
      */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-verde-800 via-verde-700 to-verde-900"
        aria-hidden="true"
      >
        {/* Patrón decorativo sutil */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #c9922a 1px, transparent 1px),
                              radial-gradient(circle at 75% 75%, #c9922a 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
          aria-hidden="true"
        />
      </div>

      {/* ── Overlay (para cuando se use imagen real) ── */}
      <div className="hero-overlay" aria-hidden="true" />

      {/* ── Contenido ── */}
      <div className="container-icv relative z-10 text-center text-white px-4 py-20">

        {/* Badge de bienvenida */}
        <div
          className={[
            'inline-flex items-center gap-2 bg-dorado-500/20 border border-dorado-400/40 text-dorado-200 text-sm font-medium px-4 py-1.5 rounded-full mb-6 transition-all duration-700',
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
          ].join(' ')}
          style={{ transitionDelay: '0ms' }}
        >
          {/* Cruz pequeña inline */}
          <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3" aria-hidden="true">
            <rect x="4.5" y="0" width="3" height="12" rx="1" fill="#e5aa3b" />
            <rect x="0" y="3.5" width="12" height="3" rx="1" fill="#e5aa3b" />
          </svg>
          Una comunidad de fe en Cartago, Costa Rica
        </div>

        {/* Título principal */}
        <h1
          id="hero-titulo"
          className={[
            'font-display font-bold leading-tight transition-all duration-700',
            'text-4xl sm:text-5xl md:text-6xl lg:text-7xl',
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
          ].join(' ')}
          style={{ transitionDelay: '150ms' }}
        >
          Bienvenidos a{' '}
          <span className="text-dorado-300 block sm:inline">
            Iglesia Comunidad Vida
          </span>
        </h1>

        {/* Slogan */}
        <p
          className={[
            'mt-6 text-lg md:text-xl lg:text-2xl text-green-100 max-w-3xl mx-auto leading-relaxed font-light italic font-display transition-all duration-700',
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
          ].join(' ')}
          style={{ transitionDelay: '300ms' }}
        >
          "No se trata de mí, se trata de Jesús!<br className="hidden sm:block" />
          No se trata de mí, se trata de los demás!"
        </p>

        {/* Subtexto */}
        <p
          className={[
            'mt-4 text-base text-green-200 max-w-xl mx-auto transition-all duration-700',
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
          ].join(' ')}
          style={{ transitionDelay: '400ms' }}
        >
          Santiago del Monte, San Diego, La Unión · Cartago, Costa Rica
        </p>

        {/* Botones CTA */}
        <div
          className={[
            'mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700',
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
          ].join(' ')}
          style={{ transitionDelay: '500ms' }}
        >
          <Button
            href="#eventos"
            variant="primary"
            size="lg"
            onClick={() => document.getElementById('eventos')?.scrollIntoView({ behavior: 'smooth' })}
            aria-label="Conoce más sobre nuestra iglesia"
          >
            Conoce más
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5" aria-hidden="true">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Button>

          <Button
            href="#ubicacion"
            variant="outline-white"
            size="lg"
            onClick={() => document.getElementById('ubicacion')?.scrollIntoView({ behavior: 'smooth' })}
            aria-label="Ver dónde estamos ubicados"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5" aria-hidden="true">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            ¿Dónde estamos?
          </Button>
        </div>

        {/* Datos rápidos */}
        <div
          className={[
            'mt-16 grid grid-cols-2 md:grid-cols-3 gap-6 max-w-2xl mx-auto transition-all duration-700',
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
          ].join(' ')}
          style={{ transitionDelay: '650ms' }}
        >
          {[
            { number: '~300', label: 'platos cada viernes' },
            { number: 'Dom', label: 'Servicio 10am' },
            { number: 'Mié', label: 'Estudio 7pm' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display font-bold text-dorado-300 text-2xl md:text-3xl">
                {stat.number}
              </p>
              <p className="text-green-200 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Indicador de scroll ── */}
      <button
        type="button"
        onClick={handleScrollDown}
        className={[
          'absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 hover:text-dorado-300 transition-all duration-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dorado-400 rounded-full p-1',
          visible ? 'opacity-100' : 'opacity-0',
        ].join(' ')}
        style={{ transitionDelay: '900ms' }}
        aria-label="Desplazarse hacia abajo para ver más contenido"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-8 h-8 scroll-indicator"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    </section>
  )
}

export default Hero
