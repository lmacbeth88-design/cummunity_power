import { useState, useEffect } from 'react';
import { Modal, Input, Select } from '../../../components/ui';
import { PAYMENT_METHODS, PAYMENT_STATUS } from '../data/mockPayments';

/**
 * Modal formulario para registrar/editar un pago.
 */
export default function PaymentForm({ open, onClose, onSave, payment = null, studioId, clients = [] }) {
  const isEdit = !!payment;

  const [form, setForm] = useState({
    clientName: '',
    concept: '',
    amount: '',
    method: PAYMENT_METHODS.EFECTIVO,
    status: PAYMENT_STATUS.PAGADO,
    date: new Date().toISOString().slice(0, 10),
    dueDate: '',
  });

  useEffect(() => {
    if (payment) {
      setForm({
        clientName: payment.clientName || '',
        concept: payment.concept || '',
        amount: payment.amount || '',
        method: payment.method || PAYMENT_METHODS.EFECTIVO,
        status: payment.status || PAYMENT_STATUS.PAGADO,
        date: payment.date || '',
        dueDate: payment.dueDate || '',
      });
    } else {
      setForm({
        clientName: '',
        concept: '',
        amount: '',
        method: PAYMENT_METHODS.EFECTIVO,
        status: PAYMENT_STATUS.PAGADO,
        date: new Date().toISOString().slice(0, 10),
        dueDate: '',
      });
    }
  }, [payment, open]);

  const handleSave = () => {
    if (!form.clientName || !form.amount) return;
    const client = clients.find((c) => c.name === form.clientName);
    onSave({
      ...form,
      studioId,
      amount: Number(form.amount),
      currency: 'CLP',
      clientAvatar: client?.avatar || `https://i.pravatar.cc/150?u=${Date.now()}`,
      date: form.status === PAYMENT_STATUS.PAGADO ? form.date : null,
    });
    onClose();
  };

  const set = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));

  const clientOptions = [
    { value: '', label: 'Seleccionar alumna' },
    ...clients.map((c) => ({ value: c.name, label: c.name })),
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Editar Pago' : 'Registrar Pago'}
      confirmLabel={isEdit ? 'Guardar cambios' : 'Registrar pago'}
      onConfirm={handleSave}
    >
      <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
        <Select label="Alumna" value={form.clientName} onChange={set('clientName')} options={clientOptions} />
        <Input label="Concepto" value={form.concept} onChange={set('concept')} placeholder="Ej: Paquete 8 clases" />
        <Input label="Monto (CLP)" type="number" value={form.amount} onChange={set('amount')} placeholder="65000" />
        <Select
          label="Método de pago"
          value={form.method}
          onChange={set('method')}
          options={Object.values(PAYMENT_METHODS).map((m) => ({ value: m, label: m }))}
        />
        <Select
          label="Estado"
          value={form.status}
          onChange={set('status')}
          options={Object.values(PAYMENT_STATUS).map((s) => ({ value: s, label: s }))}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Fecha de pago" type="date" value={form.date} onChange={set('date')} />
          <Input label="Fecha vencimiento" type="date" value={form.dueDate} onChange={set('dueDate')} />
        </div>
      </div>
    </Modal>
  );
}
