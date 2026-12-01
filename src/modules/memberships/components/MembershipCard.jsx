import { Card, Avatar, Badge, ProgressBar, Button } from '../../../components/ui';
import { MEMBERSHIP_STATUS, MEMBERSHIP_TYPE } from '../data/mockMemberships';

export default function MembershipCard({ membership, onEdit, onDelete }) {
  const statusVariant = {
    [MEMBERSHIP_STATUS.ACTIVO]: 'success',
    [MEMBERSHIP_STATUS.POR_VENCER]: 'warning',
    [MEMBERSHIP_STATUS.VENCIDO]: 'danger',
  };

  const isUnlimited = membership.type === MEMBERSHIP_TYPE.MENSUAL;
  const expDate = new Date(membership.expirationDate).toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' });
  const today = new Date();
  const daysLeft = Math.max(0, Math.ceil((new Date(membership.expirationDate) - today) / (1000 * 60 * 60 * 24)));

  return (
    <Card hover variant="elevated">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Avatar src={membership.clientAvatar} name={membership.clientName} size="sm" />
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#F5F5F7] truncate">{membership.clientName}</p>
            <p className="text-[10px] text-[#A1A1AA] truncate">{membership.planName}</p>
          </div>
        </div>
        <Badge variant={statusVariant[membership.status]} dot>{membership.status}</Badge>
      </div>

      <div className="mb-3">
        {isUnlimited ? (
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#A1A1AA]">Acceso:</span>
            <Badge variant="purple">Ilimitado</Badge>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-[#A1A1AA]">Créditos usados:</span>
              <span className="text-[#F5F5F7] font-medium">{membership.creditsUsed}/{membership.creditsTotal}</span>
            </div>
            <ProgressBar value={membership.creditsUsed} max={membership.creditsTotal} size="sm" />
          </>
        )}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] mb-3">
        <span className="text-[#A1A1AA]">Vence: {expDate}</span>
        {membership.status !== MEMBERSHIP_STATUS.VENCIDO && (
          <span className={daysLeft <= 7 ? 'text-amber-400' : 'text-[#A1A1AA]'}>{daysLeft} días</span>
        )}
      </div>

      <div className="flex gap-2 pt-2 border-t border-white/10">
        <Button variant="ghost" size="sm" onClick={() => onEdit?.(membership)} className="flex-1">Editar</Button>
        <Button variant="danger" size="sm" onClick={() => onDelete?.(membership)} className="flex-1">Eliminar</Button>
      </div>
    </Card>
  );
}
