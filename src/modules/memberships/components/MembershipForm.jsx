import { useState, useEffect } from 'react';
import { Modal, Input, Select } from '../../../components/ui';
import { MEMBERSHIP_STATUS, MEMBERSHIP_TYPE } from '../data/mockMemberships';

/**
 * Modal formulario para agregar/editar una membresía asignada.
 */
export default function MembershipForm({ open, onClose, onSave, membership = null, studioId, clients = [], plans = [] }) {
  const isEdit = !!membership;

  const [form, setForm] = useState({
    clientName: '',
    planName: '',
    type: MEMBERSHIP_TYPE.PAQUETE,
    creditsTotal: 8,
    creditsUsed: 0,
    startDate: new Date().toISOString().slice(0, 10),
    expirationDate: '',
    status: MEMBERSHIP_STATUS.ACTIVO,
  });

  useEffect(() => {
    if (membership) {
      setForm({
        clientName: membership.clientName || '',
        planName: membership.planName || '',
        type: membership.type || MEMBERSHIP_TYPE.PAQUETE,
        creditsTotal: membership.creditsTotal || 0,
        creditsUsed: membership.creditsUsed || 0,
        startDate: membership.startDate || '',
        expirationDate: membership.expirationDate || '',
        status: membership.status || MEMBERSHIP_STATUS.ACTIVO,
      });
    } else {
      setForm({
        clientName: '',
        planName: '',
        type: MEMBERSHIP_TYPE.PAQUETE,
        creditsTotal: 8,
        creditsUsed: 0,
        startDate: new Date().toISOString().slice(0, 10),
        expirationDate: '',
        status: MEMBERSHIP_STATUS.ACTIVO,
      });
    }
  }, [membership, open]);

  const handleSave = () => {
    if (!form.clientName || !form.planName) return;
    const client = clients.find((c) => c.name === form.clientName);
    const isUnlimited = form.type === MEMBERSHIP_TYPE.MENSUAL;
    onSave({
      ...form,
      studioId,
      clientId: client?.id || null,
      clientAvatar: client?.avatar || `https://i.pravatar.cc/150?u=${Date.now()}`,
      creditsTotal: isUnlimited ? null : Number(form.creditsTotal),
      creditsUsed: isUnlimited ? null : Number(form.creditsUsed),
      creditsRemaining: isUnlimited ? null : Number(form.creditsTotal) - Number(form.creditsUsed),
    });
    onClose();
  };

  const set = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));

  const clientOptions = [
    { value: '', label: 'Seleccionar alumna' },
    ...clients.map((c) => ({ value: c.name, label: c.name })),
  ];
  const planOptions = [
    { value: '', label: 'Seleccionar plan' },
    ...plans.map((p) => ({ value: p.name, label: `${p.name} (${new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', minimumFractionDigits: 0 }).format(p.price)})` })),
  ];
  const statusOptions = Object.values(MEMBERSHIP_STATUS).map((s) => ({ value: s, label: s }));
  const typeOptions = Object.values(MEMBERSHIP_TYPE).map((t) => ({ value: t, label: t }));

  // Auto-fill al seleccionar un plan
  const handlePlanChange = (planName) => {
    set('planName')(planName);
    const selected = plans.find((p) => p.name === planName);
    if (selected) {
      setForm((prev) => ({
        ...prev,
        planName,
        type: selected.type,
        creditsTotal: selected.credits || 0,
      }));
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Editar Membresía' : 'Asignar Membresía'}
      confirmLabel={isEdit ? 'Guardar cambios' : 'Asignar'}
      onConfirm={handleSave}
    >
      <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
        <Select label="Alumna" value={form.clientName} onChange={set('clientName')} options={clientOptions} />
        <Select label="Plan" value={form.planName} onChange={handlePlanChange} options={planOptions} />
        <Select label="Tipo" value={form.type} onChange={set('type')} options={typeOptions} />
        {form.type === MEMBERSHIP_TYPE.PAQUETE && (
          <div className="grid grid-cols-2 gap-3">
            <Input label="Créditos total" type="number" value={form.creditsTotal} onChange={set('creditsTotal')} />
            <Input label="Créditos usados" type="number" value={form.creditsUsed} onChange={set('creditsUsed')} />
          </div>
        )}
        <div className="grid grid-cols-2 gap-3">
          <Input label="Fecha inicio" type="date" value={form.startDate} onChange={set('startDate')} />
          <Input label="Fecha vencimiento" type="date" value={form.expirationDate} onChange={set('expirationDate')} />
        </div>
        <Select label="Estado" value={form.status} onChange={set('status')} options={statusOptions} />
      </div>
    </Modal>
  );
}
