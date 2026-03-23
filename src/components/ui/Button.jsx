/**
 * Button — Componente de botón reutilizable
 *
 * @param {Object} props
 * @param {'primary' | 'secondary' | 'outline' | 'ghost'} props.variant - Estilo visual del botón
 * @param {'sm' | 'md' | 'lg'} props.size - Tamaño del botón
 * @param {string} [props.className] - Clases adicionales de Tailwind
 * @param {boolean} [props.fullWidth] - Si debe ocupar el ancho completo
 * @param {React.ReactNode} props.children - Contenido del botón
 * @param {string} [props.href] - Si se provee, renderiza como <a>
 */
const Button = ({
  variant = 'primary',
  size = 'md',
  className = '',
  fullWidth = false,
  children,
  href,
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-md transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dorado-500 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary:
      'bg-dorado-500 text-white hover:bg-dorado-600 active:bg-dorado-700 shadow-sm hover:shadow-md',
    secondary:
      'bg-verde-600 text-white hover:bg-verde-700 active:bg-verde-800 shadow-sm hover:shadow-md',
    outline:
      'border-2 border-dorado-500 text-dorado-500 hover:bg-dorado-500 hover:text-white active:bg-dorado-600',
    ghost:
      'text-verde-600 hover:bg-verde-50 active:bg-verde-100',
    'outline-white':
      'border-2 border-white text-white hover:bg-white hover:text-verde-600 active:bg-gray-100',
  }

  const sizes = {
    sm:  'px-3 py-1.5 text-sm',
    md:  'px-5 py-2.5 text-base',
    lg:  'px-7 py-3.5 text-lg',
  }

  const classes = [
    base,
    variants[variant] ?? variants.primary,
    sizes[size] ?? sizes.md,
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
