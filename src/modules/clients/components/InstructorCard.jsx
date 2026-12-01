import { Card, Avatar, Badge, Button } from '../../../components/ui';

export default function InstructorCard({ instructor, onEdit, onDelete }) {
  const isActive = instructor.status === 'Activa';

  return (
    <Card hover variant="elevated">
      <div className="flex items-center gap-3 mb-3">
        <Avatar src={instructor.avatar} name={instructor.name} size="lg" />
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-[#F5F5F7] truncate">{instructor.name}</h3>
          <p className="text-xs text-[#A1A1AA]">{instructor.level}</p>
        </div>
        <Badge variant={isActive ? 'success' : 'danger'} dot>{instructor.status}</Badge>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {instructor.disciplines.map((disc) => (<Badge key={disc} variant="purple">{disc}</Badge>))}
      </div>

      <div className="space-y-1.5 text-xs text-[#A1A1AA] mb-3">
        <div className="flex justify-between"><span>Alumnas:</span><span className="text-[#F5F5F7] font-medium">{instructor.studentsCount}</span></div>
        <div className="flex justify-between"><span>Bloques:</span><span className="text-[#F5F5F7] font-medium">{instructor.schedule.length}</span></div>
      </div>

      {instructor.schedule.length > 0 && (
        <div className="pt-2 border-t border-white/10 mb-3">
          <div className="flex flex-wrap gap-1">
            {instructor.schedule.map((slot, i) => (<Badge key={i} variant="neutral">{slot}</Badge>))}
          </div>
        </div>
      )}

      <div className="flex gap-2 pt-2 border-t border-white/10">
        <Button variant="ghost" size="sm" onClick={() => onEdit(instructor)} className="flex-1">Editar</Button>
        <Button variant="danger" size="sm" onClick={() => onDelete(instructor)} className="flex-1">Eliminar</Button>
      </div>
    </Card>
  );
}
