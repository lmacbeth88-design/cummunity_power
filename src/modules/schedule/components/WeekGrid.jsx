import { DAYS } from '../data/mockClasses';
import ClassCard from './ClassCard';

export default function WeekGrid({ classes, onEdit, onDelete }) {
  const classesByDay = DAYS.reduce((acc, day) => {
    acc[day] = classes.filter((c) => c.day === day);
    return acc;
  }, {});

  return (
    <div className="hidden md:grid grid-cols-6 gap-3">
      {DAYS.map((day) => (
        <div key={day} className="space-y-2">
          <div className="glass-elevated rounded-lg px-3 py-2 text-center border border-white/10">
            <span className="text-xs font-medium text-[#A1A1AA] uppercase tracking-wider">{day}</span>
            {classesByDay[day].length > 0 && <span className="ml-1.5 text-[10px] text-purple-400">({classesByDay[day].length})</span>}
          </div>
          <div className="space-y-2">
            {classesByDay[day].length > 0 ? (
              classesByDay[day].map((cls) => (
                <ClassCard key={cls.id} classItem={cls} compact onEdit={onEdit} onDelete={onDelete} />
              ))
            ) : (
              <div className="rounded-lg border border-dashed border-white/10 p-4 text-center bg-white/[0.02]">
                <p className="text-[10px] text-[#A1A1AA]">Sin clases</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
