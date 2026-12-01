/**
 * Avatar reutilizable con fallback de iniciales.
 *
 * Uso:
 *   <Avatar src={url} name="Carolina Paz" size="md" />
 *   <Avatar name="VP" size="sm" /> // Sin imagen, muestra iniciales
 */
export default function Avatar({
  src,
  name = '',
  size = 'md',
  className = '',
}) {
  const sizes = {
    xs: 'w-6 h-6 text-[8px]',
    sm: 'w-8 h-8 text-[10px]',
    md: 'w-10 h-10 text-xs',
    lg: 'w-12 h-12 text-sm',
    xl: 'w-16 h-16 text-base',
  };

  const rings = {
    xs: 'ring-1 ring-white/10',
    sm: 'ring-1 ring-white/10',
    md: 'ring-2 ring-white/10',
    lg: 'ring-2 ring-white/10',
    xl: 'ring-2 ring-white/10',
  };

  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (src) {
    return (
      <div className="relative inline-block">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/20 to-transparent blur-sm opacity-60" />
        <img
          src={src}
          alt={name}
          className={`relative rounded-full object-cover ${rings[size]} ring-purple-500/30 ${sizes[size]} ${className} glass-glow`}
        />
      </div>
    );
  }

  return (
    <div
      className={`rounded-full bg-white/[0.05] ${rings[size]} ring-purple-500/30 backdrop-blur-sm flex items-center justify-center font-medium text-purple-300 ${sizes[size]} ${className}`}
      aria-label={name}
    >
      {initials}
    </div>
  );
}
