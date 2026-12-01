import { useMemo } from 'react';
import Modal from '../../../components/ui/Modal';
import Badge from '../../../components/ui/Badge';
import Avatar from '../../../components/ui/Avatar';
import MetricCard from '../../../components/ui/MetricCard';
import Card from '../../../components/ui/Card';
import { useData } from '../../../context/DataContext';
import { STUDIO_STATUS } from '../data/mockStudios';

/**
 * Panel de detalle de un estudio socio con métricas.
 *
 * Uso:
 *   <StudioDetail
 *     open={isOpen}
 *     onClose={() => setIsOpen(false)}
 *     studio={selectedStudio}
 *   />
 */
export default function StudioDetail({ open, onClose, studio }) {
  const { clients, instructors, classes, payments, memberships } = useData();

  // Métricas del estudio
  const metrics = useMemo(() => {
    if (!studio) return null;

    const studioClients = clients.filter((c) => c.studioId === studio.id);
    const studioInstructors = instructors.filter((i) => i.studioId === studio.id);
    const studioClasses = classes.filter((c) => c.studioId === studio.id);
    const studioPayments = payments.filter((p) => p.studioId === studio.id);
    const studioMemberships = memberships.filter((m) => m.studioId === studio.id);

    const ingresosMes = studioPayments
      .filter((p) => p.status === 'Pagado')
      .reduce((sum, p) => sum + p.amount, 0);

    const pendienteCobro = studioPayments
      .filter((p) => p.status === 'Pendiente' || p.status === 'Vencido')
      .reduce((sum, p) => sum + p.amount, 0);

    return {
      totalAlumnas: studioClients.length,
      alumnasActivas: studioClients.filter((c) => c.status === 'Activa').length,
      totalInstructores: studioInstructors.length,
      clasesActivas: studioClasses.filter((c) => c.status !== 'Cancelada').length,
      membresiasActivas: studioMemberships.filter((m) => m.status === 'Activo').length,
      ingresosMes,
      pendienteCobro,
    };
  }, [studio, clients, instructors, classes, payments, memberships]);

  if (!studio) return null;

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

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={studio.name}
      cancelLabel="Cerrar"
    >
      <div className="space-y-5 max-h-[65vh] overflow-y-auto pr-2">
        {/* Header info */}
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-xl bg-purple-500/20 flex items-center justify-center text-2xl shrink-0">
            {studio.logo ? (
              <img src={studio.logo} alt={studio.name} className="w-full h-full rounded-xl object-cover" />
            ) : (
              '🏋️'
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant={statusVariant[studio.status]}>{studio.status}</Badge>
              {studio.featured && <Badge variant="info">Destacado</Badge>}
              {studio.isDemo === false && <Badge variant="success">Datos reales</Badge>}
            </div>
            <p className="text-xs text-[#A1A1AA]">
              {studio.city ? `Alcaldía ${studio.city}` : 'Ubicación por definir'}
            </p>
            <p className="text-[10px] text-[#A1A1AA] mt-0.5">
              {studio.joinDate ? `Socio desde ${studio.joinDate}` : 'Socio desde — (pendiente)'}
            </p>
          </div>
          <div className="text-right shrink-0">
            {studio.rating ? (
              <>
                <div className="flex items-center gap-1 justify-end">
                  <span className="text-yellow-400 text-sm">★</span>
                  <span className="text-sm font-bold text-[#F5F5F7]">{studio.rating}</span>
                </div>
                {studio.totalStudents ? (
                  <p className="text-[10px] text-[#A1A1AA]">{studio.totalStudents} alumnas en total</p>
                ) : null}
              </>
            ) : (
              <p className="text-[10px] text-[#A1A1AA]">Sin reseñas</p>
            )}
          </div>
        </div>

        {/* Métricas */}
        {metrics && (
          <div className="grid grid-cols-2 gap-2">
            <MetricCard label="Alumnas activas" value={metrics.alumnasActivas} color="purple" />
            <MetricCard label="Instructores" value={metrics.totalInstructores} color="sky" />
            <MetricCard label="Clases activas" value={metrics.clasesActivas} color="emerald" />
            <MetricCard label="Membresías" value={metrics.membresiasActivas} color="pink" />
          </div>
        )}

        {/* Info de contacto */}
        <Card padding="md">
          <h4 className="text-xs font-bold text-[#F5F5F7] mb-3">📋 Información de Contacto</h4>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[#A1A1AA]">Dirección</span>
              <span className="text-[#F5F5F7]">{studio.address || '—'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A1A1AA]">Teléfono</span>
              <span className="text-[#F5F5F7]">{studio.phone || '—'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A1A1AA]">Email</span>
              <span className="text-[#F5F5F7]">{studio.email || '—'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A1A1AA]">Horario</span>
              <span className="text-[#F5F5F7]">{studio.schedule || '—'}</span>
            </div>
          </div>
        </Card>

        {/* Responsable */}
        <Card padding="md">
          <h4 className="text-xs font-bold text-[#F5F5F7] mb-3">👤 Responsable</h4>
          {studio.responsibleName ? (
            <div className="flex items-center gap-3">
              <Avatar name={studio.responsibleName} size="md" />
              <div>
                <p className="text-xs font-medium text-[#F5F5F7]">{studio.responsibleName}</p>
                <p className="text-[10px] text-[#A1A1AA]">{studio.responsibleEmail || '—'}</p>
              </div>
            </div>
          ) : (
            <p className="text-[11px] text-[#A1A1AA] italic">
              Sin responsable registrado — pendiente de datos reales del estudio
            </p>
          )}
        </Card>

        {/* Disciplinas */}
        <Card padding="md">
          <h4 className="text-xs font-bold text-[#F5F5F7] mb-3">🎯 Disciplinas</h4>
          <div className="flex flex-wrap gap-2">
            {(studio.disciplines || []).map((disc) => (
              <span
                key={disc}
                className="px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-400 text-[10px] font-medium border border-purple-500/20"
              >
                {disc}
              </span>
            ))}
          </div>
        </Card>

        {/* Facturación (si hay métricas) */}
        {metrics && metrics.ingresosMes > 0 && (
          <Card padding="md">
            <h4 className="text-xs font-bold text-[#F5F5F7] mb-3">💰 Facturación Mensual</h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#A1A1AA]">Ingresos cobrados</span>
                <span className="text-emerald-400 font-medium">{formatMXN(metrics.ingresosMes)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A1A1AA]">Pendiente de cobro</span>
                <span className="text-amber-400 font-medium">{formatMXN(metrics.pendienteCobro)}</span>
              </div>
            </div>
          </Card>
        )}
      </div>
    </Modal>
  );
}
