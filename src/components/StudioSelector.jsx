import { useStudio } from '../context/StudioContext';

/**
 * Selector de estudio (tenant) en la barra superior.
 * Demuestra la capacidad multi-estudio del SaaS.
 */
export default function StudioSelector() {
  const { currentStudio, switchStudio, studios } = useStudio();

  return (
    <div className="flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      <select
        value={currentStudio.id}
        onChange={(e) => switchStudio(e.target.value)}
        className="bg-[#12111D] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-[#F5F5F7] focus:outline-none focus:border-purple-500/50 cursor-pointer"
      >
        {studios.map((studio) => (
          <option key={studio.id} value={studio.id}>
            {studio.name}
          </option>
        ))}
      </select>
    </div>
  );
}
