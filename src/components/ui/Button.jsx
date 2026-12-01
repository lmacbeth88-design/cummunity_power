/**
 * Botón reutilizable del UI Kit SkyPole.
 *
 * Variantes: primary | secondary | danger | ghost
 * Tamaños: sm | md | lg
 *
 * Uso:
 *   <Button variant="primary" size="md" onClick={fn}>Guardar</Button>
 *   <Button variant="danger" size="sm" icon={<TrashIcon />}>Eliminar</Button>
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon = null,
  disabled = false,
  fullWidth = false,
  onClick,
  type = 'button',
  className = '',
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#12111D] disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-purple-500 hover:bg-purple-600 text-white focus:ring-purple-500/50 shadow-lg shadow-purple-500/20 border border-purple-400/20',
    secondary:
      'bg-white/[0.03] hover:bg-white/[0.06] text-[#F5F5F7] border border-white/10 hover:border-white/20 focus:ring-purple-500/30 glass-glow-cyan',
    danger:
      'bg-[#FF2A85]/10 hover:bg-[#FF2A85]/20 text-[#FF2A85] border border-[#FF2A85]/30 focus:ring-[#FF2A85]/30',
    ghost:
      'bg-transparent hover:bg-white/5 text-[#A1A1AA] hover:text-[#F5F5F7] focus:ring-white/20',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-2.5 text-base',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
}
