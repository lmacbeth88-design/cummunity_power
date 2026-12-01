/**
 * Badge/Chip reutilizable para estados, etiquetas y categorías.
 *
 * Variantes: success | warning | danger | info | neutral | purple
 *
 * Uso:
 *   <Badge variant="success">Activa</Badge>
 *   <Badge variant="danger" dot>Vencida</Badge>
 */
export default function Badge({
  children,
  variant = 'neutral',
  dot = false,
  className = '',
}) {
  const variants = {
    success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40',
    warning: 'bg-amber-500/15 text-amber-400 border-amber-500/40',
    danger: 'bg-[#FF2A85]/15 text-[#FF2A85] border-[#FF2A85]/40',
    info: 'bg-sky-500/15 text-sky-400 border-sky-500/40',
    neutral: 'bg-white/10 text-[#A1A1AA] border-white/20',
    purple: 'bg-purple-500/15 text-purple-400 border-purple-500/40',
  };

  const dotColors = {
    success: 'bg-emerald-400',
    warning: 'bg-amber-400',
    danger: 'bg-[#FF2A85]',
    info: 'bg-sky-400',
    neutral: 'bg-[#A1A1AA]',
    purple: 'bg-purple-400',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[variant]} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />}
      {children}
    </span>
  );
}
