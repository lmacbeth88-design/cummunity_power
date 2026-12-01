import { Avatar, Badge, Button } from '../../../components/ui';
import { PAYMENT_STATUS } from '../data/mockPayments';

export default function PaymentTable({ payments, onEdit, onDelete }) {
  const statusVariant = { [PAYMENT_STATUS.PAGADO]: 'success', [PAYMENT_STATUS.PENDIENTE]: 'warning', [PAYMENT_STATUS.VENCIDO]: 'danger' };
  const formatAmount = (a, c) => new Intl.NumberFormat('es-CL', { style: 'currency', currency: c, minimumFractionDigits: 0 }).format(a);
  const formatDate = (d) => d ? new Date(d).toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

  return (
    <div className="hidden md:block overflow-x-auto rounded-xl glass-elevated">
      <table className="w-full text-sm text-left">
        <thead className="bg-white/[0.03] text-[#A1A1AA] text-xs uppercase tracking-wider border-b border-white/10">
          <tr>
            <th className="px-4 py-3">Alumna</th>
            <th className="px-4 py-3">Concepto</th>
            <th className="px-4 py-3 text-right">Monto</th>
            <th className="px-4 py-3">Método</th>
            <th className="px-4 py-3">Estado</th>
            <th className="px-4 py-3">Fecha</th>
            <th className="px-4 py-3 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {payments.map((payment) => (
            <tr key={payment.id} className="bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
              <td className="px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <Avatar src={payment.clientAvatar} name={payment.clientName} size="sm" />
                  <span className="font-medium text-[#F5F5F7]">{payment.clientName}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-[#A1A1AA] max-w-[180px] truncate">{payment.concept}</td>
              <td className="px-4 py-3 text-right font-bold text-[#F5F5F7]">{formatAmount(payment.amount, payment.currency)}</td>
              <td className="px-4 py-3 text-[#A1A1AA]">{payment.method || '—'}</td>
              <td className="px-4 py-3"><Badge variant={statusVariant[payment.status]} dot>{payment.status}</Badge></td>
              <td className="px-4 py-3 text-[#A1A1AA] text-xs">{formatDate(payment.date)}</td>
              <td className="px-4 py-3">
                <div className="flex gap-1 justify-center">
                  <Button variant="ghost" size="sm" onClick={() => onEdit(payment)}>Editar</Button>
                  <Button variant="danger" size="sm" onClick={() => onDelete(payment)}>✕</Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
