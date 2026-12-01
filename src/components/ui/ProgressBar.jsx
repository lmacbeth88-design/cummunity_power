/**
 * Barra de progreso reutilizable.
 *
 * Uso:
 *   <ProgressBar value={5} max={8} />
 *   <ProgressBar value={100} max={100} showLabel />
 */
export default function ProgressBar({
  value = 0,
  max = 100,
  showLabel = false,
  size = 'sm',
  className = '',
}) {
  const percent = max > 0 ? Math.min((value / max) * 100, 100) : 0;

  const barColor =
    percent >= 100
      ? 'bg-[#FF2A85]'
      : percent >= 75
        ? 'bg-amber-500'
        : 'bg-purple-500';

  const heights = {
    xs: 'h-1',
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
  };

  return (
    <div className={className}>
      {showLabel && (
        <div className="flex justify-between text-[10px] text-[#A1A1AA] mb-1">
          <span>{value}/{max}</span>
          <span>{Math.round(percent)}%</span>
        </div>
      )}
      <div className={`w-full bg-white/5 rounded-full ${heights[size]} overflow-hidden`}>
        <div
          className={`${heights[size]} rounded-full transition-all ${barColor}`}
          style={{ width: `${percent}%` }}
        />
        {/* Brillo sutil en el track */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white/[0.03] to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
