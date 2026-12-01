import { Badge, Button } from '../../../components/ui';
import { MEMBERSHIP_TYPE } from '../data/mockMemberships';

/**
 * Tarjeta de plan/paquete con acciones de editar y eliminar.
 */
export default function PlanCard({ plan, onEdit, onDelete }) {
  const formattedPrice = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: plan.currency,
    minimumFractionDigits: 0,
  }).format(plan.price);

  const isUnlimited = plan.type === MEMBERSHIP_TYPE.MENSUAL;

  return (
    <div className="glass-elevated rounded-xl p-5 border border-white/10 hover:border-purple-500/40 transition-all flex flex-col">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="text-sm font-bold text-[#F5F5F7]">{plan.name}</h4>
          <span className="text-[10px] text-purple-300 uppercase font-medium">{plan.type}</span>
        </div>
        {isUnlimited && (
          <Badge variant="purple">∞ Ilimitado</Badge>
        )}
      </div>

      <p className="text-2xl font-bold text-[#F5F5F7] mb-1">{formattedPrice}</p>

      <div className="space-y-1.5 text-xs text-[#A1A1AA] mb-4 flex-1">
        {!isUnlimited && (
          <div className="flex justify-between">
            <span>Créditos:</span>
            <span className="text-[#F5F5F7] font-medium">{plan.credits} clases</span>
          </div>
        )}
        <div className="flex justify-between">
          <span>Validez:</span>
          <span className="text-[#F5F5F7] font-medium">{plan.validityDays} días</span>
        </div>
      </div>

      <p className="text-[11px] text-[#A1A1AA] mb-3 leading-relaxed">{plan.description}</p>

      <div className="flex flex-wrap gap-1 pb-3 border-b border-white/10 mb-3">
        {plan.disciplines.map((disc) => (
          <span key={disc} className="px-2 py-0.5 bg-white/[0.03] text-[10px] text-[#A1A1AA] rounded-md border border-white/5">{disc}</span>
        ))}
      </div>

      {/* Acciones */}
      <div className="flex gap-2">
        <Button variant="ghost" size="sm" onClick={() => onEdit?.(plan)} className="flex-1">Editar</Button>
        <Button variant="danger" size="sm" onClick={() => onDelete?.(plan)} className="flex-1">Eliminar</Button>
      </div>
    </div>
  );
}
