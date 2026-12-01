import { useState, useEffect, useRef } from 'react';
import { Modal, Input, Select, Avatar } from '../../../components/ui';

const DISCIPLINES = ['Pole Sport', 'Pole Exotic', 'Aerial Hoop', 'Flexibilidad'];
const LEVELS = ['Intermedio', 'Avanzado'];

/**
 * Modal formulario para agregar/editar una instructora.
 * Incluye selector de imagen desde el dispositivo.
 */
export default function InstructorForm({ open, onClose, onSave, instructor = null, studioId }) {
  const isEdit = !!instructor;
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    level: 'Avanzado',
    status: 'Activa',
    disciplines: [],
    scheduleText: '',
  });

  const [avatarPreview, setAvatarPreview] = useState(null);

  useEffect(() => {
    if (instructor) {
      setForm({
        name: instructor.name || '',
        phone: instructor.phone || '',
        email: instructor.email || '',
        level: instructor.level || 'Avanzado',
        status: instructor.status || 'Activa',
        disciplines: instructor.disciplines || [],
        scheduleText: (instructor.schedule || []).join(', '),
      });
      setAvatarPreview(instructor.avatar || null);
    } else {
      setForm({
        name: '',
        phone: '',
        email: '',
        level: 'Avanzado',
        status: 'Activa',
        disciplines: [],
        scheduleText: '',
      });
      setAvatarPreview(null);
    }
  }, [instructor, open]);

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!form.name.trim()) return;
    const schedule = form.scheduleText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      ...form,
      studioId,
      avatar: avatarPreview || instructor?.avatar || `https://i.pravatar.cc/150?u=${Date.now()}`,
      disciplines: form.disciplines,
      schedule,
      studentsCount: instructor?.studentsCount || 0,
      hireDate: instructor?.hireDate || new Date().toISOString().slice(0, 10),
    });
    onClose();
  };

  const toggleDiscipline = (disc) => {
    setForm((prev) => ({
      ...prev,
      disciplines: prev.disciplines.includes(disc)
        ? prev.disciplines.filter((d) => d !== disc)
        : [...prev.disciplines, disc],
    }));
  };

  const set = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Editar Instructora' : 'Nueva Instructora'}
      confirmLabel={isEdit ? 'Guardar cambios' : 'Agregar instructora'}
      onConfirm={handleSave}
    >
      <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
        {/* Selector de foto */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar src={avatarPreview} name={form.name || 'Foto'} size="xl" />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-purple-500 hover:bg-purple-600 flex items-center justify-center text-white text-xs transition-colors shadow-lg"
              title="Cambiar foto"
            >
              📷
            </button>
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium text-[#F5F5F7] mb-1">Foto de perfil</p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-[10px] text-purple-400 hover:text-purple-300 underline transition-colors"
            >
              Seleccionar imagen del dispositivo
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageSelect}
              className="hidden"
            />
          </div>
        </div>

        <Input label="Nombre completo" value={form.name} onChange={set('name')} placeholder="Ej: Carolina Paz" />
        <Input label="Email" type="email" value={form.email} onChange={set('email')} placeholder="email@skypole.cl" />
        <Input label="Teléfono" value={form.phone} onChange={set('phone')} placeholder="+56 9 XXXX XXXX" />
        <Select
          label="Nivel"
          value={form.level}
          onChange={set('level')}
          options={LEVELS.map((l) => ({ value: l, label: l }))}
        />
        <Select
          label="Estado"
          value={form.status}
          onChange={set('status')}
          options={[
            { value: 'Activa', label: 'Activa' },
            { value: 'Inactiva', label: 'Inactiva' },
          ]}
        />

        {/* Disciplinas (checkboxes) */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-[#A1A1AA]">Disciplinas</label>
          <div className="flex flex-wrap gap-2">
            {DISCIPLINES.map((disc) => (
              <button
                key={disc}
                type="button"
                onClick={() => toggleDiscipline(disc)}
                className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
                  form.disciplines.includes(disc)
                    ? 'bg-purple-500/20 text-purple-400 border-purple-500/30'
                    : 'bg-white/5 text-[#A1A1AA] border-white/10 hover:border-white/20'
                }`}
              >
                {disc}
              </button>
            ))}
          </div>
        </div>

        <Input
          label="Horarios (separados por coma)"
          value={form.scheduleText}
          onChange={set('scheduleText')}
          placeholder="Ej: Lunes 10:00-12:00, Miércoles 18:00-20:00"
        />
      </div>
    </Modal>
  );
}
