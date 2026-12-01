import { Card, Badge } from '../../../components/ui';
import { mockPublicStudios } from '../data/mockPublicContent';

/**
 * Card de evento público.
 */
export default function EventCard({ event }) {
  const studio = mockPublicStudios.find((s) => s.id === event.studioId);

  const eventDate = new Date(event.date).toLocaleDateString('es-CL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <Card hover variant="elevated">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h4 className="text-sm font-semibold text-[#F5F5F7] leading-tight">{event.title}</h4>
          <p className="text-[10px] text-purple-300 mt-0.5 capitalize">{eventDate}</p>
        </div>
        <div className="flex gap-1 shrink-0">
          {event.freeEntry && <Badge variant="success">Gratis</Badge>}
          {event.featured && <Badge variant="purple">Destacado</Badge>}
        </div>
      </div>
      <p className="text-xs text-[#A1A1AA] leading-relaxed mb-3">{event.description}</p>
      <div className="space-y-1 text-[10px] text-[#A1A1AA] mb-2">
        <p>🕐 {event.time}</p>
        <p>📍 {event.location}</p>
      </div>
      <div className="pt-2 border-t border-white/10">
        <span className="text-[10px] text-purple-400">{studio?.name}</span>
      </div>
    </Card>
  );
}
