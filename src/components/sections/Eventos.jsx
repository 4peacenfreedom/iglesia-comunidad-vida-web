import { useState, useEffect, useRef } from 'react'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'
import Button from '../ui/Button'

/**
 * Datos de ejemplo de eventos.
 * TODO: Reemplazar con datos reales desde Supabase en Sprint 2.
 * Cada evento debe tener: id, titulo, fecha, hora, descripcion, categoria, imagen (opcional)
 */
const eventosEjemplo = [
  {
    id: 1,
    titulo: 'Feria Familiar',
    fecha: '2025-08-03',
    hora: '9:00 AM – 4:00 PM',
    descripcion:
      'Un día lleno de alegría para toda la familia: juegos inflables, comida típica, actividades para niños y mucho más. ¡Traigan a toda la familia!',
    // REEMPLAZAR con imagen real del evento (600x400px recomendado)
    imagenAlt: 'Niños y familias disfrutando de la Feria Familiar de la iglesia',
    categoria: 'Familias',
  },
  {
    id: 2,
    titulo: 'Campamento Juvenil',
    fecha: '2025-08-15',
    hora: 'Viernes 5pm – Domingo 12pm',
    descripcion:
      'Tres días de convivencia, adoración, deportes y crecimiento espiritual para jóvenes de 14 a 25 años. ¡Cupos limitados, inscríbete ya!',
    imagenAlt: 'Jóvenes participando en actividades del campamento juvenil',
    categoria: 'Jóvenes',
  },
  {
    id: 3,
    titulo: 'Cena de Damas',
    fecha: '2025-08-22',
    hora: '6:30 PM',
    descripcion:
      'Una velada especial de hermandad, reflexión y celebración para las mujeres de nuestra comunidad. Espacio para compartir, reír y crecer juntas.',
    imagenAlt: 'Mujeres de la comunidad compartiendo en la Cena de Damas',
    categoria: 'Damas',
  },
  {
    id: 4,
    titulo: 'Estudio Bíblico — Caballeros',
    fecha: '2025-07-26',
    hora: '7:00 PM',
    descripcion:
      'Encuentro mensual de caballeros para el estudio profundo de la Biblia, oración y compañerismo. Hombres de todas las edades son bienvenidos.',
    imagenAlt: 'Grupo de hombres en estudio bíblico',
    categoria: 'Caballeros',
  },
  {
    id: 5,
    titulo: 'Ciudadanos de Oro',
    fecha: '2025-07-30',
    hora: '10:00 AM',
    descripcion:
      'Nuestro grupo de adultos mayores se reúne para compartir, orar, estudiar la Palabra y disfrutar de actividades especiales diseñadas para ellos.',
    imagenAlt: 'Adultos mayores participando en actividades del grupo Ciudadanos de Oro',
    categoria: 'Adultos Mayores',
  },
  {
    id: 6,
    titulo: 'Grupo Familiar de Estudio Bíblico',
    fecha: '2025-08-07',
    hora: '7:00 PM',
    descripcion:
      'Reuniones en hogares de la comunidad para estudiar la Biblia en familia. Un espacio íntimo, cálido y accesible para todas las personas.',
    imagenAlt: 'Familias reunidas en estudio bíblico en un hogar de la comunidad',
    categoria: 'Familias',
  },
]

const categorias = ['Todos', 'Jóvenes', 'Niños', 'Damas', 'Caballeros', 'Familias', 'Adultos Mayores']

/** Colores de badge por categoría */
const badgeColors = {
  'Jóvenes':        'bg-blue-100 text-blue-700',
  'Niños':          'bg-yellow-100 text-yellow-700',
  'Damas':          'bg-pink-100 text-pink-700',
  'Caballeros':     'bg-indigo-100 text-indigo-700',
  'Familias':       'bg-verde-100 text-verde-700',
  'Adultos Mayores':'bg-orange-100 text-orange-700',
}

/** Formatea fecha en español de manera legible */
const formatearFecha = (fechaStr) => {
  const fecha = new Date(fechaStr + 'T00:00:00')
  return fecha.toLocaleDateString('es-CR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/**
 * Eventos — Sección de próximos eventos con grid de cards y filtros por categoría.
 *
 * TODO Sprint 2: Conectar con Supabase para obtener eventos reales.
 * TODO Sprint 2: Implementar formulario real de inscripción.
 */
const Eventos = () => {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos')
  const [visibleCards, setVisibleCards] = useState([])
  const sectionRef = useRef(null)

  const eventosFiltrados =
    categoriaActiva === 'Todos'
      ? eventosEjemplo
      : eventosEjemplo.filter((e) => e.categoria === categoriaActiva)

  // Animación de entrada con IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = parseInt(entry.target.dataset.id)
            setVisibleCards((prev) => [...new Set([...prev, id])])
          }
        })
      },
      { threshold: 0.1 }
    )

    const cards = sectionRef.current?.querySelectorAll('[data-id]')
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [eventosFiltrados])

  return (
    <section
      id="eventos"
      ref={sectionRef}
      aria-labelledby="eventos-titulo"
      className="section-padding bg-gray-50"
    >
      <div className="container-icv">
        <SectionTitle
          id="eventos-titulo"
          title="Próximos Eventos"
          subtitle="Actividades para todas las personas y etapas de la vida. Encuentra tu espacio en la comunidad."
          align="center"
        />

        {/* Filtros de categoría */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-10"
          role="group"
          aria-label="Filtrar eventos por categoría"
        >
          {categorias.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoriaActiva(cat)}
              className={[
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dorado-500',
                categoriaActiva === cat
                  ? 'bg-verde-600 text-white shadow-sm'
                  : 'bg-white text-gray-600 hover:bg-verde-50 hover:text-verde-700 border border-gray-200',
              ].join(' ')}
              aria-pressed={categoriaActiva === cat}
              aria-label={`Filtrar por categoría: ${cat}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid de eventos */}
        {eventosFiltrados.length === 0 ? (
          <p className="text-center text-gray-500 py-12" role="status">
            No hay eventos programados en esta categoría por ahora. ¡Vuelve pronto!
          </p>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            role="list"
            aria-label="Lista de próximos eventos"
          >
            {eventosFiltrados.map((evento, index) => (
              <div
                key={evento.id}
                data-id={evento.id}
                role="listitem"
                className={[
                  'transition-all duration-500',
                  visibleCards.includes(evento.id)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-6',
                ].join(' ')}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <Card
                  as="article"
                  hover
                  className="h-full flex flex-col"
                  aria-labelledby={`evento-titulo-${evento.id}`}
                >
                  {/* Imagen placeholder */}
                  <Card.Image
                    alt={evento.imagenAlt}
                    className="h-48"
                  >
                    {/* Badge de categoría sobre la imagen */}
                    <span
                      className={`absolute top-3 left-3 badge ${badgeColors[evento.categoria] ?? 'bg-gray-100 text-gray-700'}`}
                    >
                      {evento.categoria}
                    </span>
                  </Card.Image>

                  <Card.Body className="flex flex-col flex-grow">
                    {/* Fecha */}
                    <time
                      dateTime={evento.fecha}
                      className="flex items-center gap-1.5 text-xs text-dorado-600 font-medium mb-2"
                    >
                      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                      <span>{formatearFecha(evento.fecha)}</span>
                    </time>

                    <h3
                      id={`evento-titulo-${evento.id}`}
                      className="font-display font-semibold text-xl text-verde-700 mb-2 leading-snug"
                    >
                      {evento.titulo}
                    </h3>

                    <p className="text-sm text-gray-500 mb-1">
                      <span className="sr-only">Hora: </span>
                      {evento.hora}
                    </p>

                    <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-grow">
                      {evento.descripcion}
                    </p>

                    {/* CTA — TODO Sprint 2: conectar con formulario real */}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        /* TODO Sprint 2: abrir modal o redirigir a inscripción */
                        window.open(`https://wa.me/50684168852?text=Hola! Me interesa inscribirme en: ${evento.titulo}`, '_blank', 'noopener,noreferrer')
                      }}
                      aria-label={`Inscribirse en ${evento.titulo}`}
                    >
                      Inscribirse
                    </Button>
                  </Card.Body>
                </Card>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Eventos
