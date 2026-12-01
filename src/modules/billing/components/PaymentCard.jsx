import { Card, Avatar, Badge, Button } from '../../../components/ui';
import { PAYMENT_STATUS } from '../data/mockPayments';

export default function PaymentCard({ payment, onEdit, onDelete }) {
  const statusVariant = { [PAYMENT_STATUS.PAGADO]: 'success', [PAYMENT_STATUS.PENDIENTE]: 'warning', [PAYMENT_STATUS.VENCIDO]: 'danger' };
  const formattedAmount = new Intl.NumberFormat('es-CL', { style: 'currency', currency: payment.currency, minimumFractionDigits: 0 }).format(payment.amount);
  const formatDate = (d) => d ? new Date(d).toLocaleDateString('es-CL', { day: '2-digit', month: 'short' }) : '—';

  return (
    <Card hover variant="elevated">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Avatar src={payment.clientAvatar} name={payment.clientName} size="sm" />
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#F5F5F7] truncate">{payment.clientName}</p>
            <p className="text-[10px] text-[#A1A1AA] truncate">{payment.concept}</p>
          </div>
        </div>
        <span className="text-sm font-bold text-[#F5F5F7] whitespace-nowrap ml-2">{formattedAmount}</span>
      </div>

      <div className="flex items-center justify-between text-xs text-[#A1A1AA] mb-2">
        <span>Método: {payment.method || 'Sin definir'}</span>
        <span>Vence: {formatDate(payment.dueDate)}</span>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-white/10">
        <Badge variant={statusVariant[payment.status]} dot>{payment.status}</Badge>
        {payment.date && <span className="text-[10px] text-emerald-400">Pagado {formatDate(payment.date)}</span>}
      </div>

      <div className="flex gap-2 mt-3 pt-2 border-t border-white/10">
        <Button variant="ghost" size="sm" onClick={() => onEdit(payment)} className="flex-1">Editar</Button>
        <Button variant="danger" size="sm" onClick={() => onDelete(payment)} className="flex-1">Eliminar</Button>
      </div>
    </Card>
  );
}
