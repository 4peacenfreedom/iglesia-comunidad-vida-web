import { useRef, useState, useEffect } from 'react'
import SectionTitle from '../ui/SectionTitle'
import Button from '../ui/Button'

/**
 * Ubicacion — Sección de ubicación, horarios de servicio, contacto y formulario.
 *
 * Incluye:
 * - Mapa de Google Maps con el iframe real provisto
 * - Dirección formateada
 * - Teléfono con link tel: y botón de WhatsApp
 * - Horarios de servicios (placeholder editables)
 * - Formulario de contacto básico (solo HTML, sin backend)
 *
 * TODO Sprint 3: Conectar el formulario a Resend para envío real de correos.
 */

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

/**
 * Horarios de servicios.
 * REEMPLAZAR con los horarios reales de la iglesia confirmados por el pastor.
 */
const horariosServicios = [
  {
    dia: 'Domingo',
    descripcion: 'Servicio dominical',
    hora: '10:00 AM – 12:00 PM', // TODO: confirmar horario real con el pastor
  },
  {
    dia: 'Miércoles',
    descripcion: 'Estudio bíblico',
    hora: '7:00 PM – 9:00 PM', // TODO: confirmar horario real con el pastor
  },
  {
    dia: 'Viernes',
    descripcion: 'Cena Comunitaria',
    hora: 'Verificar con el pastor', // TODO: confirmar horario real con el pastor
  },
]

const Ubicacion = () => {
  const [visible, setVisible] = useState(false)
  const [formStatus, setFormStatus] = useState('idle') // 'idle' | 'sending' | 'sent' | 'error'
  const [formData, setFormData] = useState({ nombre: '', email: '', mensaje: '' })
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  /**
   * TODO Sprint 3: Conectar con Resend para envío real.
   * Por ahora, simula el envío y redirige a WhatsApp como fallback.
   */
  const handleSubmit = (e) => {
    e.preventDefault()
    setFormStatus('sending')

    // Fallback temporal: abrir WhatsApp con el mensaje
    const mensaje = encodeURIComponent(
      `Hola! Mi nombre es ${formData.nombre} y me contacto desde el sitio web.\n\n${formData.mensaje}\n\nCorreo: ${formData.email}`
    )
    window.open(`https://wa.me/50684168852?text=${mensaje}`, '_blank', 'noopener,noreferrer')

    setTimeout(() => {
      setFormStatus('sent')
      setFormData({ nombre: '', email: '', mensaje: '' })
    }, 500)
  }

  const inputClasses =
    'w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-800 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-verde-400 focus:border-verde-400 transition-colors'

  return (
    <section
      id="ubicacion"
      ref={sectionRef}
      aria-labelledby="ubicacion-titulo"
      className="section-padding bg-white"
    >
      <div className="container-icv">
        <SectionTitle
          id="ubicacion-titulo"
          title="Ubicación y Contacto"
          subtitle="Estamos en Santiago del Monte, Cartago. ¡Te esperamos con los brazos abiertos!"
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

          {/* ── Columna izquierda: mapa + info de contacto ── */}
          <div
            className={[
              'space-y-6 transition-all duration-700',
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
            ].join(' ')}
          >
            {/* Mapa de Google Maps — iframe real provisto por la iglesia */}
            <div className="rounded-xl overflow-hidden shadow-lg border border-gray-200 aspect-video">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.3401440927246!2d-84.00270842572286!3d9.89440977484425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fa0e175e83e3def%3A0xe3efa943713cf170!2sIglesia%20Comunidad%20Vida!5e1!3m2!1ses!2scr!4v1774226045190!5m2!1ses!2scr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de ubicación de Iglesia Comunidad Vida en Santiago del Monte, Cartago"
                aria-label="Mapa interactivo mostrando la ubicación de Iglesia Comunidad Vida en Google Maps"
              />
            </div>

            {/* Información de contacto */}
            <address className="not-italic space-y-4">
              {/* Dirección */}
              <div className="flex items-start gap-3">
                <div className="mt-1 w-9 h-9 rounded-full bg-verde-50 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5 text-verde-600" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-verde-700 text-sm">Dirección</p>
                  <p className="text-gray-600 text-sm mt-0.5">
                    Santiago del Monte<br />
                    San Diego, La Unión<br />
                    Cartago, Costa Rica
                  </p>
                </div>
              </div>

              {/* Teléfono */}
              <div className="flex items-start gap-3">
                <div className="mt-1 w-9 h-9 rounded-full bg-verde-50 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5 text-verde-600" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-verde-700 text-sm">Teléfono</p>
                  <div className="flex flex-wrap items-center gap-3 mt-1">
                    <a
                      href="tel:+50684168852"
                      className="text-gray-600 text-sm hover:text-verde-600 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-400 rounded"
                      aria-label="Llamar al 8416-8852"
                    >
                      8416-8852
                    </a>
                    <a
                      href="https://wa.me/50684168852"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-medium px-3 py-1.5 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
                      aria-label="Enviar mensaje de WhatsApp al 8416-8852 (abre en nueva pestaña)"
                    >
                      <WhatsAppIcon />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </address>

            {/* Horarios de servicios */}
            <div className="bg-verde-50 rounded-xl p-5 border border-verde-100">
              <h3 className="font-display font-semibold text-verde-700 text-base mb-4 flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5 text-dorado-500" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
                </svg>
                Horarios de Servicios
              </h3>
              <ul className="space-y-3" role="list">
                {horariosServicios.map((h) => (
                  <li
                    key={h.dia}
                    className="flex items-start justify-between gap-4 text-sm"
                  >
                    <div>
                      <span className="font-semibold text-verde-700">{h.dia}</span>
                      <span className="text-gray-500 ml-1.5">{h.descripcion}</span>
                    </div>
                    <span className="text-dorado-600 font-medium whitespace-nowrap">{h.hora}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Columna derecha: formulario de contacto ── */}
          <div
            className={[
              'transition-all duration-700 delay-200',
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
            ].join(' ')}
          >
            <div className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm">
              <h3
                id="contacto"
                className="font-display font-semibold text-verde-700 text-2xl mb-2"
              >
                Envíanos un mensaje
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                ¿Tienes preguntas o quieres conocernos? Escríbenos y te respondemos pronto.
              </p>

              {formStatus === 'sent' ? (
                <div
                  className="flex flex-col items-center justify-center text-center py-10 gap-4"
                  role="alert"
                  aria-live="polite"
                >
                  <div className="w-16 h-16 bg-verde-100 rounded-full flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8 text-verde-600" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-verde-700 text-xl">¡Mensaje enviado!</p>
                    <p className="text-gray-500 text-sm mt-1">
                      Te hemos redirigido a WhatsApp para una respuesta más rápida.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormStatus('idle')}
                    className="text-sm text-dorado-600 underline underline-offset-2 hover:text-dorado-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dorado-400 rounded"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Formulario de contacto"
                >
                  <div className="space-y-4">
                    {/* Nombre */}
                    <div>
                      <label
                        htmlFor="nombre"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Nombre <span aria-hidden="true" className="text-red-500">*</span>
                        <span className="sr-only">(requerido)</span>
                      </label>
                      <input
                        type="text"
                        id="nombre"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                        minLength={2}
                        maxLength={100}
                        autoComplete="name"
                        placeholder="Tu nombre completo"
                        className={inputClasses}
                        aria-required="true"
                        aria-describedby="nombre-hint"
                      />
                      <span id="nombre-hint" className="sr-only">
                        Escribe tu nombre completo
                      </span>
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Correo electrónico <span aria-hidden="true" className="text-red-500">*</span>
                        <span className="sr-only">(requerido)</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                        placeholder="tu@correo.com"
                        className={inputClasses}
                        aria-required="true"
                        aria-describedby="email-hint"
                      />
                      <span id="email-hint" className="sr-only">
                        Tu dirección de correo electrónico para que podamos responderte
                      </span>
                    </div>

                    {/* Mensaje */}
                    <div>
                      <label
                        htmlFor="mensaje"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Mensaje <span aria-hidden="true" className="text-red-500">*</span>
                        <span className="sr-only">(requerido)</span>
                      </label>
                      <textarea
                        id="mensaje"
                        name="mensaje"
                        value={formData.mensaje}
                        onChange={handleChange}
                        required
                        rows={5}
                        minLength={10}
                        maxLength={1000}
                        placeholder="¿En qué podemos ayudarte? Cuéntanos..."
                        className={`${inputClasses} resize-y min-h-[120px]`}
                        aria-required="true"
                      />
                    </div>

                    {/* Submit */}
                    <Button
                      type="submit"
                      variant="secondary"
                      size="lg"
                      fullWidth
                      disabled={formStatus === 'sending'}
                      aria-label="Enviar mensaje de contacto"
                    >
                      {formStatus === 'sending' ? (
                        <>
                          <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Enviando...
                        </>
                      ) : (
                        'Enviar mensaje'
                      )}
                    </Button>

                    <p className="text-xs text-gray-400 text-center">
                      Al enviar, aceptas que te contactemos por los medios indicados.
                      {/* TODO Sprint 3: agregar enlace a política de privacidad */}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Ubicacion
