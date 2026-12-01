import { useState, useEffect } from 'react';
import { Modal, Input, Select } from '../../../components/ui';
import { MEMBERSHIP_TYPE } from '../data/mockMemberships';

const DISCIPLINES = ['Pole Sport', 'Pole Exotic', 'Aerial Hoop', 'Flexibilidad'];

/**
 * Modal formulario para agregar/editar un plan del catálogo.
 */
export default function PlanForm({ open, onClose, onSave, plan = null, studioId }) {
  const isEdit = !!plan;

  const [form, setForm] = useState({
    name: '',
    type: MEMBERSHIP_TYPE.PAQUETE,
    credits: 8,
    validityDays: 45,
    price: '',
    description: '',
    disciplines: [],
  });

  useEffect(() => {
    if (plan) {
      setForm({
        name: plan.name || '',
        type: plan.type || MEMBERSHIP_TYPE.PAQUETE,
        credits: plan.credits || 0,
        validityDays: plan.validityDays || 30,
        price: plan.price || '',
        description: plan.description || '',
        disciplines: plan.disciplines || [],
      });
    } else {
      setForm({
        name: '',
        type: MEMBERSHIP_TYPE.PAQUETE,
        credits: 8,
        validityDays: 45,
        price: '',
        description: '',
        disciplines: [],
      });
    }
  }, [plan, open]);

  const handleSave = () => {
    if (!form.name.trim() || !form.price) return;
    onSave({
      ...form,
      studioId,
      credits: form.type === MEMBERSHIP_TYPE.MENSUAL ? null : Number(form.credits),
      validityDays: Number(form.validityDays),
      price: Number(form.price),
      currency: 'CLP',
    });
    onClose();
  };

  const set = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));

  const toggleDiscipline = (disc) => {
    setForm((prev) => ({
      ...prev,
      disciplines: prev.disciplines.includes(disc)
        ? prev.disciplines.filter((d) => d !== disc)
        : [...prev.disciplines, disc],
    }));
  };

  const typeOptions = Object.values(MEMBERSHIP_TYPE).map((t) => ({ value: t, label: t }));

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Editar Plan' : 'Nuevo Plan'}
      confirmLabel={isEdit ? 'Guardar cambios' : 'Agregar plan'}
      onConfirm={handleSave}
    >
      <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
        <Input label="Nombre del plan" value={form.name} onChange={set('name')} placeholder="Ej: Paquete 8 Clases" />
        <Select label="Tipo" value={form.type} onChange={set('type')} options={typeOptions} />
        {form.type === MEMBERSHIP_TYPE.PAQUETE && (
          <Input label="Créditos (clases)" type="number" value={form.credits} onChange={set('credits')} />
        )}
        <Input label="Validez (días)" type="number" value={form.validityDays} onChange={set('validityDays')} />
        <Input label="Precio (CLP)" type="number" value={form.price} onChange={set('price')} placeholder="65000" />
        <Input label="Descripción" value={form.description} onChange={set('description')} placeholder="Descripción breve del plan..." />

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-[#A1A1AA]">Disciplinas incluidas</label>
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
      </div>
    </Modal>
  );
}
