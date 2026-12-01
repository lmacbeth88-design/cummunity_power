/**
 * Card de métrica/KPI reutilizable.
 *
 * Uso:
 *   <MetricCard label="Cobrado" value="$95.000" color="emerald" />
 *   <MetricCard label="Vencidas" value="3" color="pink" />
 */
export default function MetricCard({
  label,
  value,
  color = 'purple',
  className = '',
}) {
  const colors = {
    purple: { bg: 'bg-purple-500/10', text: 'text-purple-400' },
    emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400' },
    amber: { bg: 'bg-amber-500/10', text: 'text-amber-400' },
    pink: { bg: 'bg-[#FF2A85]/10', text: 'text-[#FF2A85]' },
    sky: { bg: 'bg-sky-500/10', text: 'text-sky-400' },
  };

  const c = colors[color] || colors.purple;

  return (
    <div className={`glass-base rounded-xl p-4 border border-white/10 ${className} transition-all hover:bg-white/[0.06] hover:border-white/20 hover:shadow-lg hover:shadow-purple-500/5`}>
      <p className="text-xs text-[#A1A1AA] mb-1">{label}</p>
      <p className={`text-lg font-bold ${c.text}`}>{value}</p>
    </div>
  );
}
