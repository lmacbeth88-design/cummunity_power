import { useState, useEffect, useRef } from 'react';
import { Modal, Input, Select, Avatar, Button } from '../../../components/ui';
import { LEVELS, STATUS } from '../data/mockClients';

const DISCIPLINES = ['Pole Sport', 'Pole Exotic', 'Aerial Hoop', 'Flexibilidad'];

/**
 * Modal formulario para agregar/editar una alumna.
 * Incluye selector de imagen desde el dispositivo.
 */
export default function ClientForm({ open, onClose, onSave, client = null, studioId }) {
  const isEdit = !!client;
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    discipline: DISCIPLINES[0],
    level: LEVELS.BASICO,
    membership: '',
    creditsRemaining: 0,
    creditsTotal: 0,
    status: STATUS.ACTIVA,
    expirationDate: '',
  });

  const [avatarPreview, setAvatarPreview] = useState(null);

  useEffect(() => {
    if (client) {
      setForm({
        name: client.name || '',
        phone: client.phone || '',
        discipline: client.discipline || DISCIPLINES[0],
        level: client.level || LEVELS.BASICO,
        membership: client.membership || '',
        creditsRemaining: client.creditsRemaining ?? 0,
        creditsTotal: client.creditsTotal ?? 0,
        status: client.status || STATUS.ACTIVA,
        expirationDate: client.expirationDate || '',
      });
      setAvatarPreview(client.avatar || null);
    } else {
      setForm({
        name: '',
        phone: '',
        discipline: DISCIPLINES[0],
        level: LEVELS.BASICO,
        membership: '',
        creditsRemaining: 0,
        creditsTotal: 0,
        status: STATUS.ACTIVA,
        expirationDate: '',
      });
      setAvatarPreview(null);
    }
  }, [client, open]);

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
    onSave({
      ...form,
      studioId,
      avatar: avatarPreview || client?.avatar || `https://i.pravatar.cc/150?u=${Date.now()}`,
      creditsRemaining: form.creditsTotal > 0 ? Number(form.creditsRemaining) : null,
      creditsTotal: form.creditsTotal > 0 ? Number(form.creditsTotal) : null,
    });
    onClose();
  };

  const set = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));

  const levelOptions = Object.values(LEVELS).map((l) => ({ value: l, label: l }));
  const statusOptions = Object.values(STATUS).map((s) => ({ value: s, label: s }));
  const disciplineOptions = DISCIPLINES.map((d) => ({ value: d, label: d }));

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Editar Alumna' : 'Nueva Alumna'}
      confirmLabel={isEdit ? 'Guardar cambios' : 'Agregar alumna'}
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

        <Input label="Nombre completo" value={form.name} onChange={set('name')} placeholder="Ej: María López" />
        <Input label="Teléfono" value={form.phone} onChange={set('phone')} placeholder="+56 9 XXXX XXXX" />
        <Select label="Disciplina" value={form.discipline} onChange={set('discipline')} options={disciplineOptions} />
        <Select label="Nivel" value={form.level} onChange={set('level')} options={levelOptions} />
        <Select label="Estado" value={form.status} onChange={set('status')} options={statusOptions} />
        <Input label="Membresía / Paquete" value={form.membership} onChange={set('membership')} placeholder="Ej: Paquete 8 clases" />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Créditos total" type="number" value={form.creditsTotal} onChange={set('creditsTotal')} />
          <Input label="Créditos restantes" type="number" value={form.creditsRemaining} onChange={set('creditsRemaining')} />
        </div>
        <Input label="Fecha vencimiento" type="date" value={form.expirationDate} onChange={set('expirationDate')} />
      </div>
    </Modal>
  );
}
