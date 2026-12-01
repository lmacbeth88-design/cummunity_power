import { Card, Badge, ProgressBar, Button } from '../../../components/ui';
import { CLASS_STATUS } from '../data/mockClasses';

export default function ClassCard({ classItem, compact = false, onEdit, onDelete }) {
  const statusConfig = {
    [CLASS_STATUS.DISPONIBLE]: { dot: 'bg-emerald-400' },
    [CLASS_STATUS.LLENA]: { dot: 'bg-amber-400' },
    [CLASS_STATUS.CANCELADA]: { dot: 'bg-[#FF2A85]' },
  };
  const config = statusConfig[classItem.status];

  return (
    <Card hover padding="sm" className={classItem.status === CLASS_STATUS.CANCELADA ? 'opacity-50' : ''}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="min-w-0">
          <h4 className="text-sm font-semibold text-[#F5F5F7] truncate">{classItem.discipline}</h4>
          <p className="text-[10px] text-purple-300">{classItem.level}</p>
        </div>
        <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${config.dot}`} />
      </div>

      <div className="space-y-1 mb-2">
        <p className="text-xs text-[#F5F5F7] font-medium">{classItem.time}</p>
        {!compact && <p className="text-[10px] text-[#A1A1AA]">{classItem.instructor}</p>}
      </div>

      <div className="flex items-center justify-between text-[10px] mb-1">
        <span className="text-[#A1A1AA]">{classItem.enrolled}/{classItem.capacity} cupos</span>
        {classItem.waitlist > 0 && <Badge variant="warning">+{classItem.waitlist} espera</Badge>}
      </div>

      <ProgressBar value={classItem.enrolled} max={classItem.capacity} size="xs" />

      {!compact && <p className="text-[10px] text-[#A1A1AA] mt-1.5">{classItem.room}</p>}

      {/* Acciones (solo vista expandida) */}
      {!compact && onEdit && (
        <div className="flex gap-2 mt-2 pt-2 border-t border-white/10">
          <Button variant="ghost" size="sm" onClick={() => onEdit(classItem)} className="flex-1">Editar</Button>
          <Button variant="danger" size="sm" onClick={() => onDelete(classItem)} className="flex-1">✕</Button>
        </div>
      )}
    </Card>
  );
}
