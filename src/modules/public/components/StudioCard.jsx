import { Card, Badge } from '../../../components/ui';

/**
 * Card de estudio para el menú lateral y la sección de estudios.
 */
export default function StudioCard({ studio, onClick, compact = false }) {
  if (compact) {
    return (
      <button
        onClick={() => onClick?.(studio)}
        className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors group"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0 overflow-hidden">
            {studio.logo ? (
              <img src={studio.logo} alt={studio.name} className="w-full h-full object-cover rounded-lg" />
            ) : (
              <span className="text-sm">🏋️</span>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#F5F5F7] group-hover:text-purple-300 transition-colors truncate">
              {studio.name}
            </p>
            <p className="text-[10px] text-[#A1A1AA]">{studio.city || 'Ubicación por definir'}</p>
          </div>
        </div>
      </button>
    );
  }

  return (
    <Card hover onClick={() => onClick?.(studio)} variant="elevated">
      <div className="flex items-start gap-3">
        <div className="w-14 h-14 rounded-xl glass-base border border-purple-500/30 flex items-center justify-center shrink-0 overflow-hidden">
          {studio.logo ? (
            <img src={studio.logo} alt={studio.name} className="w-full h-full object-cover rounded-xl" />
          ) : (
            <span className="text-2xl">🏋️</span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-bold text-[#F5F5F7] mb-0.5">{studio.name}</h4>
          <p className="text-[10px] text-[#A1A1AA] mb-2">
            {studio.city || 'Ubicación por definir'}
          </p>
          {studio.description && (
            <p className="text-xs text-[#A1A1AA] leading-relaxed mb-2">{studio.description}</p>
          )}
          <div className="flex flex-wrap gap-1 mb-2">
            {studio.disciplines?.map((d) => (
              <Badge key={d} variant="purple">{d}</Badge>
            ))}
          </div>
          {(studio.rating || studio.totalStudents) && (
            <div className="flex items-center gap-3 text-[10px] text-[#A1A1AA]">
              {studio.rating ? <span>⭐ {studio.rating}</span> : null}
              {studio.totalStudents ? <span>{studio.totalStudents} alumnas</span> : null}
            </div>
          )}
          {studio.hashtag && (
            <p className="text-[10px] text-purple-400 mt-1">{studio.hashtag}</p>
          )}
        </div>
      </div>
    </Card>
  );
}
