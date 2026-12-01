import { useState, useMemo } from 'react';
import { LEVELS, STATUS } from './data/mockClients';
import { useStudio } from '../../context/StudioContext';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { SearchBar, Select, Badge, Button, Modal } from '../../components/ui';
import ClientCard from './components/ClientCard';
import ClientTable from './components/ClientTable';
import ClientForm from './components/ClientForm';
import UserRegistrationModal from './components/UserRegistrationModal';
import { ROLES } from '../../context/AuthContext';

export default function ClientsView() {
  const { currentStudio } = useStudio();
  const { clients, addClient, updateClient, deleteClient } = useData();
  const [search, setSearch] = useState('');
  const [filterLevel, setFilterLevel] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  // Modal states
  const [formOpen, setFormOpen] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [userRegOpen, setUserRegOpen] = useState(false);
  const { isAdminEstudio } = useAuth();

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const matchesTenant = client.studioId === currentStudio.id;
      const matchesSearch = !search || client.name.toLowerCase().includes(search.toLowerCase());
      const matchesLevel = !filterLevel || client.level === filterLevel;
      const matchesStatus = !filterStatus || client.status === filterStatus;
      return matchesTenant && matchesSearch && matchesLevel && matchesStatus;
    });
  }, [clients, search, filterLevel, filterStatus, currentStudio.id]);

  const handleAdd = () => {
    setEditingClient(null);
    setFormOpen(true);
  };

  const handleEdit = (client) => {
    setEditingClient(client);
    setFormOpen(true);
  };

  const handleSave = (data) => {
    if (editingClient) {
      updateClient(editingClient.id, data);
    } else {
      addClient(data);
    }
  };

  const handleDelete = () => {
    if (deleteTarget) {
      deleteClient(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  const levelOptions = [
    { value: '', label: 'Todos los niveles' },
    ...Object.values(LEVELS).map((l) => ({ value: l, label: l })),
  ];
  const statusOptions = [
    { value: '', label: 'Todos los estados' },
    { value: STATUS.ACTIVA, label: STATUS.ACTIVA },
    { value: STATUS.VENCIDA, label: STATUS.VENCIDA },
  ];

  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-lg font-bold text-[#F5F5F7]">
          Alumnas
          <Badge variant="purple" className="ml-2">{filteredClients.length}</Badge>
        </h2>
        <Button variant="primary" size="sm" onClick={handleAdd}>+ Nueva Alumna</Button>
        {isAdminEstudio && (
          <Button variant="outline" size="sm" onClick={() => setUserRegOpen(true)}>
            + Registrar Usuario
          </Button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Buscar alumna..." className="flex-1" />
        <Select value={filterLevel} onChange={setFilterLevel} options={levelOptions} />
        <Select value={filterStatus} onChange={setFilterStatus} options={statusOptions} />
      </div>

      <ClientTable clients={filteredClients} onEdit={handleEdit} onDelete={setDeleteTarget} />

      <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredClients.map((client) => (
          <ClientCard key={client.id} client={client} onEdit={handleEdit} onDelete={setDeleteTarget} />
        ))}
      </div>

      {filteredClients.length === 0 && (
        <div className="text-center py-12">
          <p className="text-[#A1A1AA] text-sm">No se encontraron alumnas con esos filtros.</p>
        </div>
      )}

      {/* Form Modal */}
      <ClientForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={handleSave}
        client={editingClient}
        studioId={currentStudio.id}
      />

      {/* Registro de usuarios con acceso (Admin de Estudio) */}
      <UserRegistrationModal
        open={userRegOpen}
        onClose={() => setUserRegOpen(false)}
        initialRole={ROLES.ALUMNA}
        initialStudioId={currentStudio.id}
      />

      {/* Delete Confirmation */}
      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Eliminar alumna"
        description={`¿Estás segura de eliminar a ${deleteTarget?.name}? Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar"
        confirmVariant="danger"
        onConfirm={handleDelete}
      />
    </section>
  );
}
