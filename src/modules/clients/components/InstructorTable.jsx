import { Avatar, Badge, Button } from '../../../components/ui';

export default function InstructorTable({ instructors, onEdit, onDelete }) {
  return (
    <div className="hidden md:block overflow-x-auto rounded-xl glass-elevated">
      <table className="w-full text-sm text-left">
        <thead className="bg-white/[0.03] text-[#A1A1AA] text-xs uppercase tracking-wider border-b border-white/10">
          <tr>
            <th className="px-4 py-3">Instructora</th>
            <th className="px-4 py-3">Disciplinas</th>
            <th className="px-4 py-3 text-center">Alumnas</th>
            <th className="px-4 py-3">Horarios</th>
            <th className="px-4 py-3">Estado</th>
            <th className="px-4 py-3 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {instructors.map((instructor) => (
            <tr key={instructor.id} className="bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Avatar src={instructor.avatar} name={instructor.name} size="sm" />
                  <div>
                    <p className="font-medium text-[#F5F5F7]">{instructor.name}</p>
                    <p className="text-xs text-[#A1A1AA]">{instructor.level}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-1">
                  {instructor.disciplines.map((disc) => (<Badge key={disc} variant="purple">{disc}</Badge>))}
                </div>
              </td>
              <td className="px-4 py-3 text-center text-[#F5F5F7] font-medium">{instructor.studentsCount}</td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-1 max-w-[250px]">
                  {instructor.schedule.length > 0
                    ? instructor.schedule.map((slot, i) => (<Badge key={i} variant="neutral">{slot}</Badge>))
                    : <span className="text-xs text-[#A1A1AA] italic">Sin horario</span>}
                </div>
              </td>
              <td className="px-4 py-3">
                <Badge variant={instructor.status === 'Activa' ? 'success' : 'danger'} dot>{instructor.status}</Badge>
              </td>
              <td className="px-4 py-3">
                <div className="flex gap-1 justify-center">
                  <Button variant="ghost" size="sm" onClick={() => onEdit(instructor)}>Editar</Button>
                  <Button variant="danger" size="sm" onClick={() => onDelete(instructor)}>✕</Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
