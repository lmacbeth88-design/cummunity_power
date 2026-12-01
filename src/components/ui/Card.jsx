/**
 * Card contenedor reutilizable - Glassmorphism.
 *
 * Uso:
 *   <Card>Contenido libre</Card>
 *   <Card hover padding="lg">Con hover y padding grande</Card>
 *   <Card variant="accent" padding="lg">Con brillo purple</Card>
 *   <Card variant="neon" padding="lg">Con brillo rosa</Card>
 */
export default function Card({
  children,
  hover = false,
  padding = 'md',
  className = '',
  onClick,
  variant = 'default',
}) {
  const paddings = {
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };

  const variants = {
    default: 'bg-white/[0.03] border-white/10',
    accent: 'glass-accent',
    neon: 'glass-neon',
    elevated: 'glass-elevated',
  };

  const baseClasses = `rounded-xl ${paddings[padding]} ${variants[variant]} ${hover ? 'glass-hover cursor-pointer' : ''}`;

  return (
    <div
      onClick={onClick}
      className={`${baseClasses} ${className}`}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
}
