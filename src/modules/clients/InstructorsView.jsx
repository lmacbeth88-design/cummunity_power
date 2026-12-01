import { useState, useMemo } from 'react';
import { useStudio } from '../../context/StudioContext';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { SearchBar, Select, Badge, Button, Modal } from '../../components/ui';
import InstructorCard from './components/InstructorCard';
import InstructorTable from './components/InstructorTable';
import InstructorForm from './components/InstructorForm';
import UserRegistrationModal from './components/UserRegistrationModal';
import { ROLES } from '../../context/AuthContext';

export default function InstructorsView() {
  const { currentStudio } = useStudio();
  const { instructors, addInstructor, updateInstructor, deleteInstructor } = useData();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterDiscipline, setFilterDiscipline] = useState('');

  const [formOpen, setFormOpen] = useState(false);
  const [editingInstructor, setEditingInstructor] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [userRegOpen, setUserRegOpen] = useState(false);
  const { isAdminEstudio } = useAuth();

  const tenantInstructors = useMemo(() => {
    return instructors.filter((i) => i.studioId === currentStudio.id);
  }, [instructors, currentStudio.id]);

  const availableDisciplines = useMemo(() => {
    return [...new Set(tenantInstructors.flatMap((i) => i.disciplines))];
  }, [tenantInstructors]);

  const filteredInstructors = useMemo(() => {
    return tenantInstructors.filter((instructor) => {
      const matchesSearch = !search || instructor.name.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = !filterStatus || instructor.status === filterStatus;
      const matchesDiscipline = !filterDiscipline || instructor.disciplines.includes(filterDiscipline);
      return matchesSearch && matchesStatus && matchesDiscipline;
    });
  }, [tenantInstructors, search, filterStatus, filterDiscipline]);

  const handleAdd = () => { setEditingInstructor(null); setFormOpen(true); };
  const handleEdit = (inst) => { setEditingInstructor(inst); setFormOpen(true); };
  const handleSave = (data) => {
    if (editingInstructor) { updateInstructor(editingInstructor.id, data); }
    else { addInstructor(data); }
  };
  const handleDelete = () => { if (deleteTarget) { deleteInstructor(deleteTarget.id); setDeleteTarget(null); } };

  const disciplineOptions = [
    { value: '', label: 'Todas las disciplinas' },
    ...availableDisciplines.map((d) => ({ value: d, label: d })),
  ];
  const statusOptions = [
    { value: '', label: 'Todos los estados' },
    { value: 'Activa', label: 'Activa' },
    { value: 'Inactiva', label: 'Inactiva' },
  ];

  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-lg font-bold text-[#F5F5F7]">
          Instructoras <Badge variant="purple" className="ml-2">{filteredInstructors.length}</Badge>
        </h2>
        <Button variant="primary" size="sm" onClick={handleAdd}>+ Nueva Instructora</Button>
        {isAdminEstudio && (
          <Button variant="outline" size="sm" onClick={() => setUserRegOpen(true)}>
            + Registrar Usuario
          </Button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Buscar instructora..." className="flex-1" />
        <Select value={filterDiscipline} onChange={setFilterDiscipline} options={disciplineOptions} />
        <Select value={filterStatus} onChange={setFilterStatus} options={statusOptions} />
      </div>

      <InstructorTable instructors={filteredInstructors} onEdit={handleEdit} onDelete={setDeleteTarget} />

      <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredInstructors.map((inst) => (
          <InstructorCard key={inst.id} instructor={inst} onEdit={handleEdit} onDelete={setDeleteTarget} />
        ))}
      </div>

      {filteredInstructors.length === 0 && (
        <div className="text-center py-12"><p className="text-[#A1A1AA] text-sm">No se encontraron instructoras.</p></div>
      )}

      <InstructorForm open={formOpen} onClose={() => setFormOpen(false)} onSave={handleSave} instructor={editingInstructor} studioId={currentStudio.id} />

      {/* Registro de usuarios con acceso (Admin de Estudio) */}
      <UserRegistrationModal
        open={userRegOpen}
        onClose={() => setUserRegOpen(false)}
        initialRole={ROLES.INSTRUCTOR}
        initialStudioId={currentStudio.id}
      />

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Eliminar instructora" description={`¿Eliminar a ${deleteTarget?.name}?`} confirmLabel="Eliminar" confirmVariant="danger" onConfirm={handleDelete} />
    </section>
  );
}
