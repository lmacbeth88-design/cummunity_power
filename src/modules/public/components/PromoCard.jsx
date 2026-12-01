import { Card, Badge } from '../../../components/ui';
import { mockPublicStudios } from '../data/mockPublicContent';

/**
 * Card de promoción pública.
 */
export default function PromoCard({ promo }) {
  const studio = mockPublicStudios.find((s) => s.id === promo.studioId);

  const daysLeft = Math.ceil(
    (new Date(promo.validUntil) - new Date()) / (1000 * 60 * 60 * 24)
  );

  return (
    <Card hover variant="elevated">
      <div className="flex items-start justify-between mb-2">
        <h4 className="text-sm font-semibold text-[#F5F5F7] leading-tight">{promo.title}</h4>
        {promo.featured && (
          <Badge variant="danger">🔥 Destacada</Badge>
        )}
      </div>
      <p className="text-xs text-[#A1A1AA] leading-relaxed mb-3">{promo.description}</p>
      <div className="flex items-center justify-between pt-2 border-t border-white/10">
        <span className="text-[10px] text-purple-400">{studio?.name}</span>
        <span className={`text-[10px] ${daysLeft <= 7 ? 'text-amber-400' : 'text-[#A1A1AA]'}`}>
          {daysLeft > 0 ? `${daysLeft} días restantes` : 'Expirada'}
        </span>
      </div>
    </Card>
  );
}
