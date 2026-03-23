/**
 * SectionTitle — Título de sección con línea decorativa dorada
 *
 * @param {Object} props
 * @param {string} props.id - ID para aria-labelledby en la sección padre
 * @param {string} props.title - Título principal (Playfair Display)
 * @param {string} [props.subtitle] - Subtítulo o descripción
 * @param {'left' | 'center'} [props.align] - Alineación del texto
 * @param {'dark' | 'light'} [props.theme] - Tema oscuro o claro (para fondos de color)
 * @param {string} [props.className] - Clases adicionales
 */
const SectionTitle = ({
  id,
  title,
  subtitle,
  align = 'center',
  theme = 'dark',
  className = '',
}) => {
  const isCenter = align === 'center'
  const isLight = theme === 'light'

  return (
    <div
      className={[
        'mb-12',
        isCenter ? 'text-center' : 'text-left',
        className,
      ].join(' ')}
    >
      {/* Línea decorativa dorada */}
      <div
        className={[
          'h-1 w-16 bg-gradient-to-r from-dorado-400 to-dorado-600 rounded-full mb-4',
          isCenter ? 'mx-auto' : '',
        ].join(' ')}
        aria-hidden="true"
      />

      <h2
        id={id}
        className={[
          'font-display font-bold leading-tight',
          'text-3xl sm:text-4xl lg:text-5xl',
          isLight ? 'text-white' : 'text-verde-700',
        ].join(' ')}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={[
            'mt-4 text-lg leading-relaxed max-w-2xl',
            isCenter ? 'mx-auto' : '',
            isLight ? 'text-green-100' : 'text-gray-600',
          ].join(' ')}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionTitle
