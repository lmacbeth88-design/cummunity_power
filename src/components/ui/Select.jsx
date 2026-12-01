/**
 * Select dropdown reutilizable con estilo consistente.
 *
 * Uso:
 *   <Select
 *     label="Nivel"
 *     value={level}
 *     onChange={setLevel}
 *     options={[
 *       { value: '', label: 'Todos' },
 *       { value: 'Básico', label: 'Básico' },
 *     ]}
 *   />
 */
export default function Select({
  label,
  value,
  onChange,
  options = [],
  disabled = false,
  className = '',
  id,
}) {
  const selectId = id || label?.toLowerCase().replace(/\s/g, '-');

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={selectId} className="block text-xs font-medium text-[#A1A1AA]">
          {label}
        </label>
      )}
      <select
        id={selectId}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        disabled={disabled}
        className="w-full px-4 py-2.5 bg-white/[0.03] border border-white/10 rounded-lg text-sm text-[#F5F5F7] focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:bg-white/[0.06] hover:border-white/20"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
