/**
 * Card — Tarjeta de contenido reutilizable
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className] - Clases adicionales
 * @param {boolean} [props.hover] - Activa efecto hover con elevación
 * @param {string} [props.as] - Elemento HTML a renderizar ('div', 'article', etc.)
 */
const Card = ({
  children,
  className = '',
  hover = false,
  as: Tag = 'div',
  ...props
}) => {
  const classes = [
    'bg-white rounded-xl overflow-hidden',
    hover
      ? 'shadow-md hover:shadow-xl transition-shadow duration-300 hover:-translate-y-1 transform transition-transform'
      : 'shadow-md',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  )
}

/**
 * Card.Image — Imagen de la tarjeta
 */
Card.Image = function CardImage({ src, alt, className = '', children }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        /* Placeholder cuando no hay imagen real */
        <div
          className="w-full h-full bg-gradient-to-br from-verde-100 to-verde-200 flex items-center justify-center"
          role="img"
          aria-label={alt}
        >
          <div className="text-center text-verde-600 p-4">
            <svg
              className="w-12 h-12 mx-auto mb-2 opacity-40"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="text-xs opacity-60">{alt}</p>
          </div>
        </div>
      )}
      {children}
    </div>
  )
}

/**
 * Card.Body — Cuerpo / contenido de la tarjeta
 */
Card.Body = function CardBody({ children, className = '' }) {
  return (
    <div className={`p-5 ${className}`}>
      {children}
    </div>
  )
}

export default Card
