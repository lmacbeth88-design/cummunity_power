import { useState, useMemo } from 'react';
import { useStudio } from '../../context/StudioContext';
import { useAuth, ROLES } from '../../context/AuthContext';
import {
  Card,
  Badge,
  Button,
  SearchBar,
  MetricCard,
  Modal,
} from '../../components/ui';
import StudioForm from './components/StudioForm';
import StudioDetail from './components/StudioDetail';
import UserRegistrationModal from '../../modules/clients/components/UserRegistrationModal';
import { STUDIO_STATUS } from './data/mockStudios';

/**
 * Vista de gestión de estudios socios — Admin General.
 *
 * Funcionalidades:
 * - Grid de estudios con stats
 * - Búsqueda por nombre/ciudad
 * - Agregar nuevo estudio
 * - Editar estudio existente
 * - Ver detalle con métricas
 * - Activar/desactivar estudio
 * - Eliminar estudio
 */
export default function StudiosView() {
  const { studios, platformStats, addStudio, updateStudio, deleteStudio, toggleStudioStatus } =
    useStudio();
  const { isAdminGeneral } = useAuth();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [formOpen, setFormOpen] = useState(false);
  const [editingStudio, setEditingStudio] = useState(null);
  const [detailStudio, setDetailStudio] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [userRegOpen, setUserRegOpen] = useState(false);

  // Filtrado
  const filteredStudios = useMemo(() => {
    return studios.filter((s) => {
      const matchSearch =
        !search ||
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        (s.city || '').toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'all' || s.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [studios, search, statusFilter]);

  // Handlers
  const handleAdd = () => {
    setEditingStudio(null);
    setFormOpen(true);
  };

  const handleEdit = (studio) => {
    setEditingStudio(studio);
    setFormOpen(true);
  };

  const handleSave = (formData) => {
    if (editingStudio) {
      updateStudio(editingStudio.id, formData);
    } else {
      addStudio(formData);
    }
  };

  const handleDelete = () => {
    if (deleteConfirm) {
      deleteStudio(deleteConfirm.id);
      setDeleteConfirm(null);
    }
  };

  const formatMXN = (a) =>
    new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
    }).format(a);

  const statusVariant = {
    [STUDIO_STATUS.ACTIVO]: 'success',
    [STUDIO_STATUS.INACTIVO]: 'danger',
    [STUDIO_STATUS.PENDIENTE]: 'warning',
  };

  const statusFilters = [
    { key: 'all', label: 'Todos' },
    { key: STUDIO_STATUS.ACTIVO, label: 'Activos' },
    { key: STUDIO_STATUS.PENDIENTE, label: 'Pendientes' },
    { key: STUDIO_STATUS.INACTIVO, label: 'Inactivos' },
  ];

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#F5F5F7]">🏋️ Gestión de Estudios</h2>
          <p className="text-xs text-[#A1A1AA]">
            Administra los estudios socios de Community Power
          </p>
        </div>
        {isAdminGeneral && (
          <>
            <Button variant="primary" size="md" onClick={handleAdd}>
              + Agregar Estudio
            </Button>
            <Button variant="outline" size="md" onClick={() => setUserRegOpen(true)}>
              + Registrar Usuario
            </Button>
          </>
        )}
      </div>

      {/* Métricas globales */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <MetricCard label="Total Estudios" value={platformStats.totalStudios} color="purple" />
        <MetricCard label="Activos" value={platformStats.activeStudios} color="emerald" />
        <MetricCard label="Total Alumnas" value={platformStats.totalStudents} color="sky" />
        <MetricCard
          label="Ingresos Mensuales"
          value={formatMXN(platformStats.totalRevenue)}
          color="pink"
        />
      </div>

      {/* Búsqueda y filtros */}
      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Buscar por nombre o alcaldía..."
          className="flex-1"
        />
        <div className="flex gap-1.5">
          {statusFilters.map((f) => (
            <button
              key={f.key}
              onClick={() => setStatusFilter(f.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                statusFilter === f.key
                  ? 'bg-purple-500/20 text-purple-400 border border-purple-500/40'
                  : 'bg-white/5 text-[#A1A1AA] border border-white/10 hover:border-white/20'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de estudios */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredStudios.map((studio) => (
          <Card key={studio.id} hover padding="lg" onClick={() => setDetailStudio(studio)}>
            <div className="flex items-start gap-4">
              {/* Logo */}
              <div className="w-14 h-14 rounded-xl bg-purple-500/20 flex items-center justify-center text-xl shrink-0">
                {studio.logo ? (
                  <img
                    src={studio.logo}
                    alt={studio.name}
                    className="w-full h-full rounded-xl object-cover"
                  />
                ) : (
                  '🏋️'
                )}
              </div>

              {/* Info principal */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-bold text-[#F5F5F7] truncate">{studio.name}</h3>
                  <Badge variant={statusVariant[studio.status]}>{studio.status}</Badge>
                  {studio.isDemo === false && <Badge variant="success">Datos reales</Badge>}
                  {studio.isDemo === true && <Badge variant="neutral">Demo</Badge>}
                </div>
                <p className="text-[10px] text-[#A1A1AA] mb-2">
                  {studio.city || 'Ubicación por definir'}
                </p>

                {/* Disciplinas */}
                <div className="flex flex-wrap gap-1 mb-2">
                  {studio.disciplines.slice(0, 3).map((disc) => (
                    <span
                      key={disc}
                      className="px-2 py-0.5 rounded bg-white/5 text-[9px] text-[#A1A1AA]"
                    >
                      {disc}
                    </span>
                  ))}
                  {studio.disciplines.length > 3 && (
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] text-[#A1A1AA]">
                      +{studio.disciplines.length - 3}
                    </span>
                  )}
                </div>

                {/* Stats mini */}
                {studio.totalStudents || studio.totalInstructors || studio.monthlyRevenue ? (
                  <div className="flex items-center gap-3 text-[10px] text-[#A1A1AA]">
                    <span>👩‍🎓 {studio.totalStudents || 0} alumnas</span>
                    <span>👩‍🏫 {studio.totalInstructors || 0} inst.</span>
                    <span>💰 {formatMXN(studio.monthlyRevenue || 0)}/mes</span>
                  </div>
                ) : (
                  <p className="text-[10px] text-[#A1A1AA] italic">
                    Datos pendientes de carga por el estudio
                  </p>
                )}
              </div>

              {/* Rating */}
              {studio.rating ? (
                <div className="text-right shrink-0">
                  <div className="flex items-center gap-1 justify-end">
                    <span className="text-yellow-400 text-xs">★</span>
                    <span className="text-xs font-bold text-[#F5F5F7]">{studio.rating}</span>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Acciones */}
            {isAdminGeneral && (
              <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-white/5">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEdit(studio);
                  }}
                >
                  ✏️ Editar
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleStudioStatus(studio.id);
                  }}
                >
                  {studio.status === STUDIO_STATUS.ACTIVO ? '⏸️ Pausar' : '▶️ Activar'}
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeleteConfirm(studio);
                  }}
                >
                  🗑️
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Estado vacío */}
      {filteredStudios.length === 0 && (
        <div className="text-center py-12">
          <p className="text-4xl mb-3">🔍</p>
          <p className="text-sm text-[#F5F5F7] font-medium">No se encontraron estudios</p>
          <p className="text-xs text-[#A1A1AA]">
            {search ? 'Intenta con otro término de búsqueda' : 'Agrega el primer estudio socio'}
          </p>
        </div>
      )}

      {/* === MODALES === */}

      {/* Formulario agregar/editar */}
      <StudioForm
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingStudio(null);
        }}
        onSave={handleSave}
        studio={editingStudio}
      />

      {/* Detalle del estudio */}
      <StudioDetail
        open={!!detailStudio}
        onClose={() => setDetailStudio(null)}
        studio={detailStudio}
      />

      {/* Confirmar eliminación */}
      <Modal
        open={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Eliminar Estudio"
        description={`¿Estás seguro de eliminar "${deleteConfirm?.name}"? Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar"
        confirmVariant="danger"
        onConfirm={handleDelete}
      />

      {/* Registro de usuarios (Admin General) */}
      <UserRegistrationModal
        open={userRegOpen}
        onClose={() => setUserRegOpen(false)}
        initialRole={ROLES.ADMIN_ESTUDIO}
      />
    </section>
  );
}
