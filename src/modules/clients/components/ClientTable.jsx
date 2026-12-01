import { Avatar, Badge, ProgressBar, Button } from '../../../components/ui';
import { STATUS, LEVELS } from '../data/mockClients';

export default function ClientTable({ clients, onEdit, onDelete }) {
  const levelVariant = { [LEVELS.BASICO]: 'info', [LEVELS.INTERMEDIO]: 'purple', [LEVELS.AVANZADO]: 'danger' };
  const statusVariant = { [STATUS.ACTIVA]: 'success', [STATUS.POR_VENCER]: 'warning', [STATUS.VENCIDA]: 'danger' };

  return (
    <div className="hidden md:block overflow-x-auto rounded-xl glass-elevated">
      <table className="w-full text-sm text-left">
        <thead className="bg-white/[0.03] text-[#A1A1AA] text-xs uppercase tracking-wider border-b border-white/10">
          <tr>
            <th className="px-4 py-3">Alumna</th>
            <th className="px-4 py-3">Nivel</th>
            <th className="px-4 py-3">Paquete</th>
            <th className="px-4 py-3 text-center">Créditos</th>
            <th className="px-4 py-3">Estado</th>
            <th className="px-4 py-3">Vencimiento</th>
            <th className="px-4 py-3 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {clients.map((client) => {
            const creditsDisplay = client.creditsRemaining !== null
              ? `${client.creditsRemaining}/${client.creditsTotal}` : 'Ilimitado';
            const expDate = new Date(client.expirationDate).toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' });

            return (
              <tr key={client.id} className="bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar src={client.avatar} name={client.name} size="sm" />
                    <div>
                      <p className="font-medium text-[#F5F5F7]">{client.name}</p>
                      <p className="text-xs text-[#A1A1AA]">{client.discipline}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3"><Badge variant={levelVariant[client.level]}>{client.level}</Badge></td>
                <td className="px-4 py-3 text-[#A1A1AA] max-w-[200px] truncate">{client.membership}</td>
                <td className="px-4 py-3 text-center">
                  <span className="text-[#F5F5F7] font-medium">{creditsDisplay}</span>
                  {client.creditsRemaining !== null && (
                    <ProgressBar value={client.creditsTotal - client.creditsRemaining} max={client.creditsTotal} size="xs" className="mt-1 max-w-[80px] mx-auto" />
                  )}
                </td>
                <td className="px-4 py-3"><Badge variant={statusVariant[client.status]} dot>{client.status}</Badge></td>
                <td className="px-4 py-3 text-[#A1A1AA] text-xs">{expDate}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 justify-center">
                    <Button variant="ghost" size="sm" onClick={() => onEdit(client)}>Editar</Button>
                    <Button variant="danger" size="sm" onClick={() => onDelete(client)}>✕</Button>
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
