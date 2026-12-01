import { Card, Avatar, Badge, ProgressBar, Button } from '../../../components/ui';
import { STATUS, LEVELS } from '../data/mockClients';

export default function ClientCard({ client, onEdit, onDelete }) {
  const creditsDisplay =
    client.creditsRemaining !== null
      ? `${client.creditsRemaining}/${client.creditsTotal}`
      : 'Ilimitado';

  const expDate = new Date(client.expirationDate).toLocaleDateString('es-CL', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const levelVariant = { [LEVELS.BASICO]: 'info', [LEVELS.INTERMEDIO]: 'purple', [LEVELS.AVANZADO]: 'danger' };
  const statusVariant = { [STATUS.ACTIVA]: 'success', [STATUS.POR_VENCER]: 'warning', [STATUS.VENCIDA]: 'danger' };

  return (
    <Card hover variant="elevated">
      <div className="flex items-center gap-3 mb-3">
        <Avatar src={client.avatar} name={client.name} size="md" />
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-[#F5F5F7] truncate">{client.name}</h3>
          <p className="text-xs text-[#A1A1AA] truncate">{client.discipline}</p>
        </div>
        <Badge variant={levelVariant[client.level]}>{client.level}</Badge>
      </div>

      <div className="space-y-2 mb-3">
        <p className="text-xs text-[#A1A1AA] truncate">{client.membership}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#A1A1AA]">Créditos:</span>
          <span className="text-sm font-medium text-[#F5F5F7]">{creditsDisplay}</span>
        </div>
        {client.creditsRemaining !== null && (
          <ProgressBar value={client.creditsTotal - client.creditsRemaining} max={client.creditsTotal} size="sm" />
        )}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-white/10">
        <Badge variant={statusVariant[client.status]} dot>{client.status}</Badge>
        <span className="text-[10px] text-[#A1A1AA]">Vence: {expDate}</span>
      </div>

      {/* Acciones */}
      <div className="flex gap-2 mt-3 pt-2 border-t border-white/10">
        <Button variant="ghost" size="sm" onClick={() => onEdit(client)} className="flex-1">Editar</Button>
        <Button variant="danger" size="sm" onClick={() => onDelete(client)} className="flex-1">Eliminar</Button>
      </div>
    </Card>
  );
}
