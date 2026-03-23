import { useRef, useState, useEffect } from 'react'
import SectionTitle from '../ui/SectionTitle'
import Button from '../ui/Button'

/**
 * VideoEnVivo — Sección de transmisión en vivo vía Facebook Live.
 *
 * INSTRUCCIONES PARA CONFIGURAR EL STREAM:
 * 1. Obtener el Page ID de la página de Facebook de la iglesia:
 *    - Ir a la página de Facebook → "Acerca de" → buscar el número de ID
 *    - O usar: https://findmyfbid.in/ con la URL de la página
 * 2. Reemplazar FACEBOOK_PAGE_ID (abajo) con ese número
 * 3. Para YouTube: reemplazar YOUTUBE_CHANNEL_ID con el ID del canal
 *
 * TODO Sprint 2: Hacer estos IDs configurables desde variables de entorno (.env)
 */

// ─── CONFIGURACIÓN — REEMPLAZAR CON DATOS REALES ──────────────────────────
const FACEBOOK_PAGE_ID = 'PAGE_ID' // TODO: reemplazar con el ID real de la página de FB
const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@iglesiacomunidadvida' // TODO: reemplazar con URL real
const FACEBOOK_PAGE_URL = 'https://www.facebook.com/IglesiacomunidadVida' // TODO: reemplazar con URL real
// ──────────────────────────────────────────────────────────────────────────

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" />
  </svg>
)

const horarios = [
  {
    dia: 'Domingo',
    hora: '10:00 AM',
    descripcion: 'Servicio dominical',
    // REEMPLAZAR con el horario real confirmado por el pastor
  },
  {
    dia: 'Miércoles',
    hora: '7:00 PM',
    descripcion: 'Estudio bíblico en vivo',
    // REEMPLAZAR con el horario real confirmado por el pastor
  },
]

/**
 * VideoEnVivo — Sección de transmisión con embed de Facebook Live y horarios.
 */
const VideoEnVivo = () => {
  const [visible, setVisible] = useState(false)
  const [embedError, setEmbedError] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const isPlaceholderConfigured = FACEBOOK_PAGE_ID === 'PAGE_ID'

  return (
    <section
      id="en-vivo"
      ref={sectionRef}
      aria-labelledby="vivo-titulo"
      className="section-padding bg-verde-700"
    >
      <div className="container-icv">
        <SectionTitle
          id="vivo-titulo"
          title="Síguenos en Vivo"
          subtitle="Únete a nuestros servicios en tiempo real desde donde estés. Fe sin fronteras."
          align="center"
          theme="light"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">

          {/* ── Embed de video — ocupa 2/3 en desktop ── */}
          <div
            className={[
              'lg:col-span-2 transition-all duration-700',
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
            ].join(' ')}
          >
            {isPlaceholderConfigured ? (
              /*
                PLACEHOLDER: Mostrar mientras no se configura el ID de Facebook.
                INSTRUCCIONES:
                  1. Ir a Facebook y obtener el Page ID de la iglesia.
                  2. Reemplazar 'PAGE_ID' en la constante FACEBOOK_PAGE_ID al inicio de este archivo.
                  3. El embed cargará automáticamente el último video en vivo de la página.
              */
              <div
                className="w-full aspect-video bg-verde-800/60 rounded-xl border-2 border-dashed border-verde-500 flex flex-col items-center justify-center text-center p-8"
                role="img"
                aria-label="Área de transmisión en vivo - pendiente de configurar el ID de Facebook"
              >
                <div className="w-16 h-16 bg-verde-600/50 rounded-full flex items-center justify-center mb-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-dorado-300" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                </div>
                <h3 className="font-display font-semibold text-white text-xl mb-2">
                  Transmisión en Vivo
                </h3>
                <p className="text-green-200 text-sm max-w-xs">
                  <strong className="text-dorado-300">Para el pastor/administrador:</strong>{' '}
                  Editar el archivo <code className="bg-verde-700 px-1 rounded text-xs">VideoEnVivo.jsx</code>{' '}
                  y reemplazar <code className="bg-verde-700 px-1 rounded text-xs">PAGE_ID</code>{' '}
                  con el ID real de la página de Facebook.
                </p>
              </div>
            ) : (
              /*
                EMBED REAL de Facebook Live.
                Nota de accesibilidad: el iframe incluye un título descriptivo y un fallback
                de texto visible si el contenido no carga.
              */
              <div className="w-full aspect-video rounded-xl overflow-hidden shadow-2xl bg-black">
                {/* REEMPLAZAR 'PAGE_ID' con el ID real de la página de Facebook de la iglesia */}
                <iframe
                  src={`https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2F${FACEBOOK_PAGE_ID}%2Fvideos%2F&show_text=false&width=734`}
                  title="Transmisión en vivo de Iglesia Comunidad Vida en Facebook"
                  className="w-full h-full"
                  style={{ border: 0 }}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  onError={() => setEmbedError(true)}
                  aria-label="Video de transmisión en vivo de Iglesia Comunidad Vida desde Facebook"
                />
                {embedError && (
                  <p className="sr-only" role="alert">
                    No se pudo cargar la transmisión en vivo. Por favor visita nuestra{' '}
                    <a href={FACEBOOK_PAGE_URL} target="_blank" rel="noopener noreferrer">
                      página de Facebook
                    </a>{' '}
                    para ver el video.
                  </p>
                )}
              </div>
            )}

            {/* Texto alternativo accesible para usuarios de lectores de pantalla */}
            <p className="mt-3 text-green-300 text-xs text-center" role="note">
              Si el video no carga, visita directamente nuestra{' '}
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dorado-300 underline underline-offset-2 hover:text-dorado-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dorado-400"
                aria-label="Ver la transmisión en vivo en la página de Facebook de la iglesia (abre en nueva pestaña)"
              >
                página de Facebook
              </a>.
            </p>
          </div>

          {/* ── Panel lateral: horarios y CTAs ── */}
          <div
            className={[
              'space-y-6 transition-all duration-700 delay-200',
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8',
            ].join(' ')}
          >
            {/* Horarios */}
            <div className="bg-verde-600/50 backdrop-blur-sm rounded-xl p-6 border border-verde-500">
              <h3 className="font-display font-semibold text-white text-lg mb-4 flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-dorado-300" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
                </svg>
                Horarios de Transmisión
              </h3>
              <ul className="space-y-4" role="list">
                {horarios.map((h) => (
                  <li
                    key={h.dia}
                    className="flex items-start gap-3 pb-4 border-b border-verde-500/50 last:border-0 last:pb-0"
                  >
                    <div className="mt-0.5 w-2.5 h-2.5 rounded-full bg-dorado-400 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-dorado-300">{h.dia}</p>
                      <p className="text-white text-sm">{h.hora}</p>
                      <p className="text-green-300 text-xs mt-0.5">{h.descripcion}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Indicador "EN VIVO" (decorativo) */}
            <div className="flex items-center gap-2 justify-center lg:justify-start" aria-hidden="true">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
              </span>
              <span className="text-green-200 text-sm font-medium">
                Transmitimos en vivo en los horarios indicados
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3">
              <Button
                href={FACEBOOK_PAGE_URL}
                variant="primary"
                size="md"
                target="_blank"
                rel="noopener noreferrer"
                fullWidth
                aria-label="Ver transmisión en vivo en Facebook (abre en nueva pestaña)"
              >
                <FacebookIcon />
                Ver en Facebook
              </Button>
              <Button
                href={YOUTUBE_CHANNEL_URL}
                variant="outline-white"
                size="md"
                target="_blank"
                rel="noopener noreferrer"
                fullWidth
                aria-label="Suscribirse al canal de YouTube (abre en nueva pestaña)"
              >
                <YouTubeIcon />
                Suscribirse en YouTube
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default VideoEnVivo
