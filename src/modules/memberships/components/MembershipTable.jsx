import { Avatar, Badge, ProgressBar, Button } from '../../../components/ui';
import { MEMBERSHIP_STATUS, MEMBERSHIP_TYPE } from '../data/mockMemberships';

export default function MembershipTable({ memberships, onEdit, onDelete }) {
  const statusVariant = {
    [MEMBERSHIP_STATUS.ACTIVO]: 'success',
    [MEMBERSHIP_STATUS.POR_VENCER]: 'warning',
    [MEMBERSHIP_STATUS.VENCIDO]: 'danger',
  };

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <div className="hidden md:block overflow-x-auto rounded-xl glass-elevated">
      <table className="w-full text-sm text-left">
        <thead className="bg-white/[0.03] text-[#A1A1AA] text-xs uppercase tracking-wider border-b border-white/10">
          <tr>
            <th className="px-4 py-3">Alumna</th>
            <th className="px-4 py-3">Plan</th>
            <th className="px-4 py-3 text-center">Créditos</th>
            <th className="px-4 py-3">Inicio</th>
            <th className="px-4 py-3">Vencimiento</th>
            <th className="px-4 py-3">Estado</th>
            <th className="px-4 py-3 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {memberships.map((mem) => {
            const isUnlimited = mem.type === MEMBERSHIP_TYPE.MENSUAL;
            return (
              <tr key={mem.id} className="bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar src={mem.clientAvatar} name={mem.clientName} size="sm" />
                    <span className="font-medium text-[#F5F5F7]">{mem.clientName}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-[#A1A1AA]">{mem.planName}</td>
                <td className="px-4 py-3 text-center">
                  {isUnlimited ? (
                    <Badge variant="purple">Ilimitado</Badge>
                  ) : (
                    <div>
                      <span className="text-[#F5F5F7] font-medium">{mem.creditsRemaining}/{mem.creditsTotal}</span>
                      <ProgressBar value={mem.creditsUsed} max={mem.creditsTotal} size="xs" className="mt-1 max-w-[80px] mx-auto" />
                    </div>
                  )}
                </td>
                <td className="px-4 py-3 text-[#A1A1AA] text-xs">{formatDate(mem.startDate)}</td>
                <td className="px-4 py-3 text-[#A1A1AA] text-xs">{formatDate(mem.expirationDate)}</td>
                <td className="px-4 py-3"><Badge variant={statusVariant[mem.status]} dot>{mem.status}</Badge></td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 justify-center">
                    <Button variant="ghost" size="sm" onClick={() => onEdit?.(mem)}>Editar</Button>
                    <Button variant="danger" size="sm" onClick={() => onDelete?.(mem)}>✕</Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
