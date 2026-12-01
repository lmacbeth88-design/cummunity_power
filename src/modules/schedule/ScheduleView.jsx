import { useState, useMemo } from 'react';
import { DAYS, CLASS_STATUS } from './data/mockClasses';
import { useStudio } from '../../context/StudioContext';
import { useData } from '../../context/DataContext';
import { Select, MetricCard, Button, Modal } from '../../components/ui';
import ClassCard from './components/ClassCard';
import WeekGrid from './components/WeekGrid';
import ClassForm from './components/ClassForm';

export default function ScheduleView() {
  const { currentStudio } = useStudio();
  const { classes, instructors, addClass, updateClass, deleteClass } = useData();
  const [filterDay, setFilterDay] = useState('');
  const [filterDiscipline, setFilterDiscipline] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const [formOpen, setFormOpen] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const tenantClasses = useMemo(() => classes.filter((c) => c.studioId === currentStudio.id), [classes, currentStudio.id]);
  const tenantInstructors = useMemo(() => instructors.filter((i) => i.studioId === currentStudio.id && i.status === 'Activa'), [instructors, currentStudio.id]);
  const availableDisciplines = useMemo(() => [...new Set(tenantClasses.map((c) => c.discipline))], [tenantClasses]);

  const filteredClasses = useMemo(() => {
    return tenantClasses.filter((c) => {
      const matchesDay = !filterDay || c.day === filterDay;
      const matchesDiscipline = !filterDiscipline || c.discipline === filterDiscipline;
      const matchesStatus = !filterStatus || c.status === filterStatus;
      return matchesDay && matchesDiscipline && matchesStatus;
    });
  }, [tenantClasses, filterDay, filterDiscipline, filterStatus]);

  const activeClasses = tenantClasses.filter((c) => c.status !== CLASS_STATUS.CANCELADA).length;
  const totalCapacity = tenantClasses.filter((c) => c.status !== CLASS_STATUS.CANCELADA).reduce((s, c) => s + c.capacity, 0);
  const totalEnrolled = tenantClasses.filter((c) => c.status !== CLASS_STATUS.CANCELADA).reduce((s, c) => s + c.enrolled, 0);
  const totalWaitlist = tenantClasses.reduce((s, c) => s + c.waitlist, 0);

  const handleAdd = () => { setEditingClass(null); setFormOpen(true); };
  const handleEdit = (cls) => { setEditingClass(cls); setFormOpen(true); };
  const handleSave = (data) => { if (editingClass) { updateClass(editingClass.id, data); } else { addClass(data); } };
  const handleDelete = () => { if (deleteTarget) { deleteClass(deleteTarget.id); setDeleteTarget(null); } };

  const dayOptions = [{ value: '', label: 'Todos los días' }, ...DAYS.map((d) => ({ value: d, label: d }))];
  const disciplineOptions = [{ value: '', label: 'Todas las disciplinas' }, ...availableDisciplines.map((d) => ({ value: d, label: d }))];
  const statusOptions = [{ value: '', label: 'Todos los estados' }, ...Object.values(CLASS_STATUS).map((s) => ({ value: s, label: s }))];

  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-lg font-bold text-[#F5F5F7]">Horarios & Reservas <span className="text-sm font-normal text-[#A1A1AA]">Semana actual</span></h2>
        <Button variant="primary" size="sm" onClick={handleAdd}>+ Nueva Clase</Button>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <MetricCard label="Clases activas" value={activeClasses} color="purple" />
        <MetricCard label="Cupos libres" value={totalCapacity - totalEnrolled} color="emerald" />
        <MetricCard label="En espera" value={totalWaitlist} color="amber" />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Select value={filterDay} onChange={setFilterDay} options={dayOptions} />
        <Select value={filterDiscipline} onChange={setFilterDiscipline} options={disciplineOptions} />
        <Select value={filterStatus} onChange={setFilterStatus} options={statusOptions} />
      </div>

      <WeekGrid classes={filteredClasses} onEdit={handleEdit} onDelete={setDeleteTarget} />

      <div className="md:hidden space-y-4">
        {DAYS.filter((day) => !filterDay || day === filterDay).map((day) => {
          const dayClasses = filteredClasses.filter((c) => c.day === day);
          if (dayClasses.length === 0) return null;
          return (
            <div key={day}>
              <h3 className="text-xs font-medium text-[#A1A1AA] uppercase tracking-wider mb-2 px-1">{day} <span className="text-purple-400">({dayClasses.length})</span></h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {dayClasses.map((cls) => (<ClassCard key={cls.id} classItem={cls} onEdit={handleEdit} onDelete={setDeleteTarget} />))}
              </div>
            </div>
          );
        })}
        {filteredClasses.length === 0 && <div className="text-center py-12"><p className="text-[#A1A1AA] text-sm">No hay clases con esos filtros.</p></div>}
      </div>

      <ClassForm open={formOpen} onClose={() => setFormOpen(false)} onSave={handleSave} classItem={editingClass} studioId={currentStudio.id} instructors={tenantInstructors} />
      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Eliminar clase" description={`¿Eliminar ${deleteTarget?.discipline} - ${deleteTarget?.day} ${deleteTarget?.time}?`} confirmLabel="Eliminar" confirmVariant="danger" onConfirm={handleDelete} />
    </section>
  );
}
