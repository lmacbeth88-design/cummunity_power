import { useState, useMemo } from 'react';
import { PAYMENT_STATUS, PAYMENT_METHODS } from './data/mockPayments';
import { useStudio } from '../../context/StudioContext';
import { useData } from '../../context/DataContext';
import { SearchBar, Select, MetricCard, Button, Modal } from '../../components/ui';
import PaymentCard from './components/PaymentCard';
import PaymentTable from './components/PaymentTable';
import PaymentForm from './components/PaymentForm';

export default function BillingView() {
  const { currentStudio } = useStudio();
  const { payments, clients, addPayment, updatePayment, deletePayment } = useData();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterMethod, setFilterMethod] = useState('');

  const [formOpen, setFormOpen] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const tenantClients = useMemo(() => clients.filter((c) => c.studioId === currentStudio.id), [clients, currentStudio.id]);

  const filteredPayments = useMemo(() => {
    return payments.filter((p) => {
      const matchesTenant = p.studioId === currentStudio.id;
      const matchesSearch = !search || p.clientName.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = !filterStatus || p.status === filterStatus;
      const matchesMethod = !filterMethod || p.method === filterMethod;
      return matchesTenant && matchesSearch && matchesStatus && matchesMethod;
    });
  }, [payments, search, filterStatus, filterMethod, currentStudio.id]);

  const tenantPayments = useMemo(() => payments.filter((p) => p.studioId === currentStudio.id), [payments, currentStudio.id]);

  const formatCLP = (amount) => new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', minimumFractionDigits: 0 }).format(amount);
  const totalPagado = tenantPayments.filter((p) => p.status === PAYMENT_STATUS.PAGADO).reduce((s, p) => s + p.amount, 0);
  const totalPendiente = tenantPayments.filter((p) => p.status === PAYMENT_STATUS.PENDIENTE).reduce((s, p) => s + p.amount, 0);
  const totalVencido = tenantPayments.filter((p) => p.status === PAYMENT_STATUS.VENCIDO).reduce((s, p) => s + p.amount, 0);

  const handleAdd = () => { setEditingPayment(null); setFormOpen(true); };
  const handleEdit = (pay) => { setEditingPayment(pay); setFormOpen(true); };
  const handleSave = (data) => { if (editingPayment) { updatePayment(editingPayment.id, data); } else { addPayment(data); } };
  const handleDelete = () => { if (deleteTarget) { deletePayment(deleteTarget.id); setDeleteTarget(null); } };

  const statusOptions = [{ value: '', label: 'Todos los estados' }, ...Object.values(PAYMENT_STATUS).map((s) => ({ value: s, label: s }))];
  const methodOptions = [{ value: '', label: 'Todos los métodos' }, ...Object.values(PAYMENT_METHODS).map((m) => ({ value: m, label: m }))];

  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-lg font-bold text-[#F5F5F7]">Pagos <span className="text-sm font-normal text-[#A1A1AA]">({filteredPayments.length})</span></h2>
        <Button variant="primary" size="sm" onClick={handleAdd}>+ Registrar Pago</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <MetricCard label="Cobrado" value={formatCLP(totalPagado)} color="emerald" />
        <MetricCard label="Pendiente" value={formatCLP(totalPendiente)} color="amber" />
        <MetricCard label="Vencido" value={formatCLP(totalVencido)} color="pink" />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Buscar por alumna..." className="flex-1" />
        <Select value={filterStatus} onChange={setFilterStatus} options={statusOptions} />
        <Select value={filterMethod} onChange={setFilterMethod} options={methodOptions} />
      </div>

      <PaymentTable payments={filteredPayments} onEdit={handleEdit} onDelete={setDeleteTarget} />

      <div className="md:hidden grid grid-cols-1 gap-4">
        {filteredPayments.map((pay) => (<PaymentCard key={pay.id} payment={pay} onEdit={handleEdit} onDelete={setDeleteTarget} />))}
      </div>

      {filteredPayments.length === 0 && <div className="text-center py-12"><p className="text-[#A1A1AA] text-sm">No se encontraron pagos.</p></div>}

      <PaymentForm open={formOpen} onClose={() => setFormOpen(false)} onSave={handleSave} payment={editingPayment} studioId={currentStudio.id} clients={tenantClients} />
      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Eliminar pago" description={`¿Eliminar pago de ${deleteTarget?.clientName}?`} confirmLabel="Eliminar" confirmVariant="danger" onConfirm={handleDelete} />
    </section>
  );
}
