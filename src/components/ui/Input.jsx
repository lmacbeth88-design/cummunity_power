/**
 * Input de texto reutilizable con label y estado de error.
 *
 * Uso:
 *   <Input label="Nombre" value={name} onChange={setName} placeholder="Ej: María" />
 *   <Input label="Email" type="email" error="Email inválido" />
 */
export default function Input({
  label,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  error = '',
  disabled = false,
  icon = null,
  className = '',
  id,
}) {
  const inputId = id || label?.toLowerCase().replace(/\s/g, '-');

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="block text-xs font-medium text-[#A1A1AA]">
          {label}
        </label>
      )}
      <div className="relative group">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]">
            {icon}
          </span>
        )}
        <div className="relative">
          <div className="absolute inset-0 rounded-lg bg-white/[0.02] blur-sm opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />
          <input
            id={inputId}
            type={type}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            className={`w-full ${icon ? 'pl-10' : 'pl-4'} pr-4 py-2.5 bg-white/[0.03] border rounded-lg text-sm text-[#F5F5F7] placeholder-[#A1A1AA]/60 focus:outline-none focus:ring-1 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group ${
              error
                ? 'border-[#FF2A85]/50 focus:border-[#FF2A85] focus:ring-[#FF2A85]/30'
                : 'border-white/10 focus:border-purple-500/50 focus:ring-purple-500/30 focus:bg-white/[0.06]'
            }`}
          />
        </div>
      </div>
      {error && <p className="text-[10px] text-[#FF2A85]">{error}</p>}
    </div>
  );
}
