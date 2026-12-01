import { useState, useMemo } from 'react';
import { MEMBERSHIP_STATUS, MEMBERSHIP_TYPE } from './data/mockMemberships';
import { useStudio } from '../../context/StudioContext';
import { useData } from '../../context/DataContext';
import { SearchBar, Select, MetricCard, Button, Modal } from '../../components/ui';
import PlanCard from './components/PlanCard';
import PlanForm from './components/PlanForm';
import MembershipCard from './components/MembershipCard';
import MembershipTable from './components/MembershipTable';
import MembershipForm from './components/MembershipForm';

export default function MembershipsView() {
  const { currentStudio } = useStudio();
  const { plans, memberships, clients, addMembership, updateMembership, deleteMembership } = useData();

  const [activeTab, setActiveTab] = useState('asignadas');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('');
  const [search, setSearch] = useState('');

  // CRUD state — Membresías
  const [memFormOpen, setMemFormOpen] = useState(false);
  const [editingMem, setEditingMem] = useState(null);
  const [deleteMemTarget, setDeleteMemTarget] = useState(null);

  // CRUD state — Planes
  const [planFormOpen, setPlanFormOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [deletePlanTarget, setDeletePlanTarget] = useState(null);
  const [localPlans, setLocalPlans] = useState(plans);

  // Sync plans from context (in case they change)
  useMemo(() => setLocalPlans(plans), [plans]);

  const studioPlans = useMemo(() => localPlans.filter((p) => p.studioId === currentStudio.id), [localPlans, currentStudio.id]);
  const tenantClients = useMemo(() => clients.filter((c) => c.studioId === currentStudio.id), [clients, currentStudio.id]);

  const filteredMemberships = useMemo(() => {
    return memberships.filter((mem) => {
      const matchesTenant = mem.studioId === currentStudio.id;
      const matchesSearch = !search || mem.clientName.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = !filterStatus || mem.status === filterStatus;
      const matchesType = !filterType || mem.type === filterType;
      return matchesTenant && matchesSearch && matchesStatus && matchesType;
    });
  }, [memberships, currentStudio.id, search, filterStatus, filterType]);

  const tenantMemberships = useMemo(() => memberships.filter((m) => m.studioId === currentStudio.id), [memberships, currentStudio.id]);
  const activeCount = tenantMemberships.filter((m) => m.status === MEMBERSHIP_STATUS.ACTIVO).length;
  const warningCount = tenantMemberships.filter((m) => m.status === MEMBERSHIP_STATUS.POR_VENCER).length;
  const expiredCount = tenantMemberships.filter((m) => m.status === MEMBERSHIP_STATUS.VENCIDO).length;

  // Handlers — Membresías
  const handleAddMem = () => { setEditingMem(null); setMemFormOpen(true); };
  const handleEditMem = (mem) => { setEditingMem(mem); setMemFormOpen(true); };
  const handleSaveMem = (data) => {
    if (editingMem) { updateMembership(editingMem.id, data); }
    else { addMembership(data); }
  };
  const handleDeleteMem = () => { if (deleteMemTarget) { deleteMembership(deleteMemTarget.id); setDeleteMemTarget(null); } };

  // Handlers — Planes (local state, no DataContext yet)
  const handleAddPlan = () => { setEditingPlan(null); setPlanFormOpen(true); };
  const handleEditPlan = (plan) => { setEditingPlan(plan); setPlanFormOpen(true); };
  const handleSavePlan = (data) => {
    if (editingPlan) {
      setLocalPlans((prev) => prev.map((p) => p.id === editingPlan.id ? { ...p, ...data } : p));
    } else {
      setLocalPlans((prev) => [...prev, { ...data, id: `plan-${Date.now()}` }]);
    }
  };
  const handleDeletePlan = () => {
    if (deletePlanTarget) {
      setLocalPlans((prev) => prev.filter((p) => p.id !== deletePlanTarget.id));
      setDeletePlanTarget(null);
    }
  };

  const statusOptions = [{ value: '', label: 'Todos los estados' }, ...Object.values(MEMBERSHIP_STATUS).map((s) => ({ value: s, label: s }))];
  const typeOptions = [{ value: '', label: 'Todos los tipos' }, ...Object.values(MEMBERSHIP_TYPE).map((t) => ({ value: t, label: t }))];

  return (
    <section className="space-y-5">
      <h2 className="text-lg font-bold text-[#F5F5F7]">Paquetes & Membresías</h2>

      <div className="grid grid-cols-3 gap-3">
        <MetricCard label="Activas" value={activeCount} color="emerald" />
        <MetricCard label="Por vencer" value={warningCount} color="amber" />
        <MetricCard label="Vencidas" value={expiredCount} color="pink" />
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1 bg-[#1E1D2B] rounded-lg p-1">
          <button onClick={() => setActiveTab('asignadas')} className={`px-4 py-1.5 rounded-md text-xs font-medium transition-colors ${activeTab === 'asignadas' ? 'bg-purple-500/20 text-purple-400' : 'text-[#A1A1AA] hover:text-[#F5F5F7]'}`}>Membresías asignadas</button>
          <button onClick={() => setActiveTab('catalogo')} className={`px-4 py-1.5 rounded-md text-xs font-medium transition-colors ${activeTab === 'catalogo' ? 'bg-purple-500/20 text-purple-400' : 'text-[#A1A1AA] hover:text-[#F5F5F7]'}`}>Catálogo de planes</button>
        </div>
        <Button variant="primary" size="sm" onClick={activeTab === 'asignadas' ? handleAddMem : handleAddPlan}>
          + {activeTab === 'asignadas' ? 'Asignar' : 'Nuevo plan'}
        </Button>
      </div>

      {/* === TAB: Membresías Asignadas === */}
      {activeTab === 'asignadas' && (
        <>
          <div className="flex flex-col sm:flex-row gap-3">
            <SearchBar value={search} onChange={setSearch} placeholder="Buscar alumna..." className="flex-1" />
            <Select value={filterStatus} onChange={setFilterStatus} options={statusOptions} />
            <Select value={filterType} onChange={setFilterType} options={typeOptions} />
          </div>

          <MembershipTable memberships={filteredMemberships} onEdit={handleEditMem} onDelete={setDeleteMemTarget} />

          <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredMemberships.map((mem) => (
              <MembershipCard key={mem.id} membership={mem} onEdit={handleEditMem} onDelete={setDeleteMemTarget} />
            ))}
          </div>

          {filteredMemberships.length === 0 && (
            <div className="text-center py-12"><p className="text-[#A1A1AA] text-sm">No se encontraron membresías.</p></div>
          )}

          <MembershipForm
            open={memFormOpen}
            onClose={() => setMemFormOpen(false)}
            onSave={handleSaveMem}
            membership={editingMem}
            studioId={currentStudio.id}
            clients={tenantClients}
            plans={studioPlans}
          />

          <Modal
            open={!!deleteMemTarget}
            onClose={() => setDeleteMemTarget(null)}
            title="Eliminar membresía"
            description={`¿Eliminar la membresía de ${deleteMemTarget?.clientName}?`}
            confirmLabel="Eliminar"
            confirmVariant="danger"
            onConfirm={handleDeleteMem}
          />
        </>
      )}

      {/* === TAB: Catálogo de Planes === */}
      {activeTab === 'catalogo' && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {studioPlans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} onEdit={handleEditPlan} onDelete={setDeletePlanTarget} />
            ))}
          </div>

          {studioPlans.length === 0 && (
            <div className="text-center py-12"><p className="text-[#A1A1AA] text-sm">No hay planes en el catálogo.</p></div>
          )}

          <PlanForm
            open={planFormOpen}
            onClose={() => setPlanFormOpen(false)}
            onSave={handleSavePlan}
            plan={editingPlan}
            studioId={currentStudio.id}
          />

          <Modal
            open={!!deletePlanTarget}
            onClose={() => setDeletePlanTarget(null)}
            title="Eliminar plan"
            description={`¿Eliminar el plan "${deletePlanTarget?.name}"? Las membresías ya asignadas no se verán afectadas.`}
            confirmLabel="Eliminar"
            confirmVariant="danger"
            onConfirm={handleDeletePlan}
          />
        </>
      )}
    </section>
  );
}
