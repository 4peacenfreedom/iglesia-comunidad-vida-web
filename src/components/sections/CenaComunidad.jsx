import { useEffect, useRef, useState } from 'react'
import Button from '../ui/Button'

/**
 * CenaComunidad — Sección destacada con diseño emocional/narrativo sobre
 * la cena comunitaria de los viernes.
 *
 * Fondo dorado pálido con textura sutil para diferenciarla del resto del sitio.
 *
 * TODO: Reemplazar el placeholder visual con una foto real de la cena comunitaria.
 * Dimensiones recomendadas: 800x600px, formato WebP.
 * Ruta sugerida: src/assets/cena-comunitaria.webp
 */

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
    <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
  </svg>
)

const statsData = [
  { number: '~300', label: 'platos preparados', sublabel: 'cada viernes' },
  { number: '52+', label: 'viernes al año', sublabel: 'sin faltar' },
  { number: '∞', label: 'amor servido', sublabel: 'a la comunidad' },
]

const CenaComunidad = () => {
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="cena-comunitaria"
      ref={sectionRef}
      aria-labelledby="cena-titulo"
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: '#faf3e0' }}
    >
      {/* Textura de fondo sutil */}
      <div
        className="absolute inset-0 bg-texture-crema opacity-60"
        aria-hidden="true"
      />

      {/* Formas decorativas */}
      <div
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-dorado-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-verde-200/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-icv relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Columna izquierda: imagen ── */}
          <div
            className={[
              'relative transition-all duration-700',
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8',
            ].join(' ')}
          >
            {/*
              REEMPLAZAR con una foto real de la cena comunitaria.
              Ejemplo:
                <img
                  src="/src/assets/cena-comunitaria.webp"
                  alt="Voluntarios de la iglesia sirviendo platos de comida a la comunidad en la cena del viernes"
                  className="w-full h-[420px] object-cover rounded-2xl shadow-2xl"
                />
            */}
            <div
              className="w-full h-[380px] md:h-[440px] rounded-2xl shadow-2xl overflow-hidden bg-gradient-to-br from-dorado-100 to-dorado-200 flex flex-col items-center justify-center"
              role="img"
              aria-label="Foto de voluntarios sirviendo platos de comida en la cena comunitaria del viernes"
            >
              {/* Ícono representativo mientras no hay imagen real */}
              <div className="text-center text-dorado-600 p-8">
                <div className="w-24 h-24 bg-dorado-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12 text-dorado-600" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13h18M3 17h18M3 9h18" />
                  </svg>
                </div>
                <p className="font-display font-semibold text-dorado-700 text-xl mb-2">
                  Cena Comunitaria
                </p>
                <p className="text-dorado-500 text-sm">
                  Foto real de la cena comunitaria
                  <br />
                  <span className="font-medium">(reemplazar con imagen real)</span>
                </p>
              </div>
            </div>

            {/* Badge flotante con el dato principal */}
            <div
              className="absolute -bottom-6 -right-4 md:right-8 bg-verde-600 text-white rounded-2xl px-6 py-4 shadow-xl"
              aria-hidden="true"
            >
              <p className="font-display font-bold text-4xl text-dorado-300 leading-none">
                ~300
              </p>
              <p className="text-green-100 text-sm mt-1">platos cada viernes</p>
            </div>
          </div>

          {/* ── Columna derecha: contenido narrativo ── */}
          <div
            className={[
              'transition-all duration-700 delay-200',
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8',
            ].join(' ')}
          >
            {/* Etiqueta de sección */}
            <div className="flex items-center gap-2 mb-4">
              <div className="h-0.5 w-8 bg-dorado-500 rounded-full" aria-hidden="true" />
              <span className="text-dorado-600 text-sm font-semibold uppercase tracking-widest">
                Todos los viernes
              </span>
            </div>

            <h2
              id="cena-titulo"
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-verde-700 leading-tight mb-6"
            >
              Alimentar el cuerpo<br />
              <span className="text-dorado-500">y el alma</span>
            </h2>

            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p className="text-lg font-light">
                Cada viernes, nuestra comunidad se convierte en un gran comedor abierto para
                todas las personas. No importa quién eres, de dónde vienes ni cuál es tu historia:
                hay un plato servido con amor esperándote.
              </p>
              <p>
                Lo que comenzó como un pequeño gesto de servicio se ha convertido en uno de los
                pilares de nuestra iglesia. Hoy preparamos alrededor de{' '}
                <strong className="text-verde-700">300 platos cada semana</strong>,
                gracias a decenas de voluntarias y voluntarios que entregan su tiempo y corazón
                para que nadie en nuestra comunidad se quede sin comer.
              </p>
              <p>
                Creemos que servir es un acto de fe. Esta cena no solo alimenta cuerpos —
                construye vínculos, restaura dignidades y recuerda que todos y todas somos
                parte de la misma familia humana.
              </p>
            </div>

            {/* Horario */}
            <div className="mt-6 inline-flex items-center gap-3 bg-white/80 border border-dorado-200 rounded-xl px-5 py-3">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-dorado-500 flex-shrink-0" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
              </svg>
              <div>
                {/* REEMPLAZAR con el horario real de la cena comunitaria */}
                <p className="text-sm font-semibold text-verde-700">Todos los viernes</p>
                <p className="text-xs text-gray-500">Horario: verificar con el pastor (TODO: actualizar hora)</p>
              </div>
            </div>

            {/* CTA a WhatsApp */}
            <div className="mt-8">
              <Button
                href="https://wa.me/50684168852?text=Hola! Me gustaría participar como voluntario/a en la Cena Comunitaria."
                variant="primary"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contactar por WhatsApp para participar como voluntario en la Cena Comunitaria"
              >
                <WhatsAppIcon />
                Quiero ser voluntario/a
              </Button>
              <p className="mt-3 text-xs text-gray-500">
                Te responderemos por WhatsApp con toda la información.
              </p>
            </div>
          </div>
        </div>

        {/* ── Estadísticas / impacto ── */}
        <div
          className={[
            'mt-16 lg:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-6 transition-all duration-700 delay-300',
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
          ].join(' ')}
        >
          {statsData.map((stat) => (
            <div
              key={stat.label}
              className="text-center bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-dorado-100 shadow-sm"
            >
              <p
                className="font-display font-bold text-5xl text-dorado-500 leading-none"
                aria-label={`${stat.number} ${stat.label} ${stat.sublabel}`}
              >
                {stat.number}
              </p>
              <p className="text-verde-700 font-semibold mt-2">{stat.label}</p>
              <p className="text-gray-400 text-sm">{stat.sublabel}</p>
            </div>
          ))}
        </div>

        {/* Cita inspiracional */}
        <blockquote
          className={[
            'mt-12 text-center max-w-2xl mx-auto transition-all duration-700 delay-400',
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
          ].join(' ')}
        >
          <div className="flex justify-center mb-3">
            <HeartIcon />
          </div>
          <p className="font-display italic text-xl text-verde-700 leading-relaxed">
            "No se trata de mí, se trata de los demás."
          </p>
          <footer className="mt-2 text-sm text-dorado-500 font-medium">
            — Eslogan de Iglesia Comunidad Vida
          </footer>
        </blockquote>
      </div>
    </section>
  )
}

export default CenaComunidad
