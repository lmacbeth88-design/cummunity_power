import { useState, useEffect } from 'react';
import { Modal, Input, Select } from '../../../components/ui';
import { DAYS, CLASS_STATUS } from '../data/mockClasses';

const DISCIPLINES = ['Pole Sport', 'Pole Exotic', 'Aerial Hoop', 'Flexibilidad'];
const LEVELS = ['Básico', 'Intermedio', 'Avanzado', 'Open'];

/**
 * Modal formulario para agregar/editar una clase.
 */
export default function ClassForm({ open, onClose, onSave, classItem = null, studioId, instructors = [] }) {
  const isEdit = !!classItem;

  const [form, setForm] = useState({
    discipline: DISCIPLINES[0],
    level: LEVELS[0],
    instructor: '',
    day: DAYS[0],
    time: '',
    room: '',
    capacity: 8,
    enrolled: 0,
    waitlist: 0,
    status: CLASS_STATUS.DISPONIBLE,
  });

  useEffect(() => {
    if (classItem) {
      setForm({
        discipline: classItem.discipline || DISCIPLINES[0],
        level: classItem.level || LEVELS[0],
        instructor: classItem.instructor || '',
        day: classItem.day || DAYS[0],
        time: classItem.time || '',
        room: classItem.room || '',
        capacity: classItem.capacity || 8,
        enrolled: classItem.enrolled || 0,
        waitlist: classItem.waitlist || 0,
        status: classItem.status || CLASS_STATUS.DISPONIBLE,
      });
    } else {
      setForm({
        discipline: DISCIPLINES[0],
        level: LEVELS[0],
        instructor: '',
        day: DAYS[0],
        time: '',
        room: '',
        capacity: 8,
        enrolled: 0,
        waitlist: 0,
        status: CLASS_STATUS.DISPONIBLE,
      });
    }
  }, [classItem, open]);

  const handleSave = () => {
    if (!form.time.trim() || !form.instructor.trim()) return;
    onSave({
      ...form,
      studioId,
      capacity: Number(form.capacity),
      enrolled: Number(form.enrolled),
      waitlist: Number(form.waitlist),
    });
    onClose();
  };

  const set = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));

  const instructorOptions = [
    { value: '', label: 'Seleccionar instructora' },
    ...instructors.map((i) => ({ value: i.name, label: i.name })),
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Editar Clase' : 'Nueva Clase'}
      confirmLabel={isEdit ? 'Guardar cambios' : 'Agregar clase'}
      onConfirm={handleSave}
    >
      <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
        <Select
          label="Disciplina"
          value={form.discipline}
          onChange={set('discipline')}
          options={DISCIPLINES.map((d) => ({ value: d, label: d }))}
        />
        <Select
          label="Nivel"
          value={form.level}
          onChange={set('level')}
          options={LEVELS.map((l) => ({ value: l, label: l }))}
        />
        <Select label="Instructora" value={form.instructor} onChange={set('instructor')} options={instructorOptions} />
        <Select
          label="Día"
          value={form.day}
          onChange={set('day')}
          options={DAYS.map((d) => ({ value: d, label: d }))}
        />
        <Input label="Horario" value={form.time} onChange={set('time')} placeholder="Ej: 18:00 - 19:30" />
        <Input label="Sala" value={form.room} onChange={set('room')} placeholder="Ej: Sala A" />
        <div className="grid grid-cols-3 gap-3">
          <Input label="Capacidad" type="number" value={form.capacity} onChange={set('capacity')} />
          <Input label="Inscritas" type="number" value={form.enrolled} onChange={set('enrolled')} />
          <Input label="Espera" type="number" value={form.waitlist} onChange={set('waitlist')} />
        </div>
        <Select
          label="Estado"
          value={form.status}
          onChange={set('status')}
          options={Object.values(CLASS_STATUS).map((s) => ({ value: s, label: s }))}
        />
      </div>
    </Modal>
  );
}
