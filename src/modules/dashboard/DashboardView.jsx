import { useState, useMemo } from 'react';
import { useStudio } from '../../context/StudioContext';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { MetricCard, Card, Avatar, Badge, ProgressBar, SearchBar, Button } from '../../components/ui';
import { STATUS } from '../clients/data/mockClients';
import { PAYMENT_STATUS } from '../billing/data/mockPayments';
import { CLASS_STATUS, DAYS } from '../schedule/data/mockClasses';
import { MEMBERSHIP_STATUS } from '../memberships/data/mockMemberships';

/**
 * Dashboard de Administrador de Estudio — Rediseñado.
 *
 * Incluye:
 * - Búsqueda rápida de alumnas
 * - Cards verticales con foto + estado de membresía
 * - Grilla de horarios con sala, instructor y especialidad
 * - Métricas por semana/mes con comparativos trimestrales
 */
export default function DashboardView() {
  const { currentStudio } = useStudio();
  const { currentUser } = useAuth();
  const { clients, payments, classes, memberships, instructors } = useData();

  const [clientSearch, setClientSearch] = useState('');

  // Datos filtrados por tenant
  const studioClients = useMemo(() => clients.filter((c) => c.studioId === currentStudio.id), [clients, currentStudio.id]);
  const studioPayments = useMemo(() => payments.filter((p) => p.studioId === currentStudio.id), [payments, currentStudio.id]);
  const studioClasses = useMemo(() => classes.filter((c) => c.studioId === currentStudio.id), [classes, currentStudio.id]);
  const studioMemberships = useMemo(() => memberships.filter((m) => m.studioId === currentStudio.id), [memberships, currentStudio.id]);
  const studioInstructors = useMemo(() => instructors.filter((i) => i.studioId === currentStudio.id), [instructors, currentStudio.id]);

  // Búsqueda de alumnas
  const filteredClients = useMemo(() => {
    if (!clientSearch) return studioClients.slice(0, 8);
    return studioClients.filter((c) => c.name.toLowerCase().includes(clientSearch.toLowerCase()));
  }, [studioClients, clientSearch]);

  // KPIs
  const totalAlumnas = studioClients.length;
  const alumnasActivas = studioClients.filter((c) => c.status === STATUS.ACTIVA).length;
  const ingresosMes = studioPayments.filter((p) => p.status === PAYMENT_STATUS.PAGADO).reduce((s, p) => s + p.amount, 0);
  const pendienteCobro = studioPayments.filter((p) => p.status === PAYMENT_STATUS.PENDIENTE || p.status === PAYMENT_STATUS.VENCIDO).reduce((s, p) => s + p.amount, 0);
  const clasesActivas = studioClasses.filter((c) => c.status !== CLASS_STATUS.CANCELADA).length;
  const memActivas = studioMemberships.filter((m) => m.status === MEMBERSHIP_STATUS.ACTIVO).length;

  const formatCLP = (a) => new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', minimumFractionDigits: 0 }).format(a);

  // Comparativos trimestrales (mock simulado)
  const trimestre = {
    membresiasProm: Math.round(memActivas * 0.85),
    clasesPromedio: Math.round(clasesActivas * 0.9),
    ingresosPromedio: Math.round(ingresosMes * 0.88),
  };

  // Horario del día (hoy)
  const todayName = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'][new Date().getDay()];
  const todayClasses = studioClasses.filter((c) => c.day === todayName && c.status !== CLASS_STATUS.CANCELADA);

  return (
    <section className="space-y-6">
      {/* Header: Bienvenida + Fecha */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar src={currentUser?.avatar} name={currentUser?.name || 'Admin'} size="lg" />
          <div>
            <h2 className="text-lg font-bold text-[#F5F5F7]">
              Hola, {currentUser?.name?.split(' ')[0] || 'Admin'}
            </h2>
            <p className="text-xs text-[#A1A1AA]">
              {currentStudio.name} — {new Date().toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
          </div>
        </div>
      </div>

      {/* === MÉTRICAS PRINCIPALES === */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard label="Alumnas activas" value={`${alumnasActivas}/${totalAlumnas}`} color="purple" />
        <MetricCard label="Ingresos del mes" value={formatCLP(ingresosMes)} color="emerald" />
        <MetricCard label="Pendiente cobro" value={formatCLP(pendienteCobro)} color="pink" />
        <MetricCard label="Membresías activas" value={memActivas} color="sky" />
      </div>

      {/* === COMPARATIVOS TRIMESTRALES === */}
      <Card variant="elevated" padding="lg">
        <h3 className="text-sm font-bold text-[#F5F5F7] mb-3">📊 Comparativo vs. promedio trimestral</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-[#A1A1AA]">Membresías</span>
              <span className="text-[#F5F5F7] font-medium">{memActivas} <span className="text-[10px] text-[#A1A1AA]">/ prom. {trimestre.membresiasProm}</span></span>
            </div>
            <ProgressBar value={memActivas} max={Math.max(memActivas, trimestre.membresiasProm) * 1.2} size="md" />
            <p className={`text-[10px] mt-1 ${memActivas >= trimestre.membresiasProm ? 'text-emerald-400' : 'text-amber-400'}`}>
              {memActivas >= trimestre.membresiasProm ? '▲' : '▼'} {Math.abs(Math.round(((memActivas - trimestre.membresiasProm) / trimestre.membresiasProm) * 100))}% vs trimestre
            </p>
          </div>
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-[#A1A1AA]">Clases/semana</span>
              <span className="text-[#F5F5F7] font-medium">{clasesActivas} <span className="text-[10px] text-[#A1A1AA]">/ prom. {trimestre.clasesPromedio}</span></span>
            </div>
            <ProgressBar value={clasesActivas} max={Math.max(clasesActivas, trimestre.clasesPromedio) * 1.2} size="md" />
            <p className={`text-[10px] mt-1 ${clasesActivas >= trimestre.clasesPromedio ? 'text-emerald-400' : 'text-amber-400'}`}>
              {clasesActivas >= trimestre.clasesPromedio ? '▲' : '▼'} {Math.abs(Math.round(((clasesActivas - trimestre.clasesPromedio) / trimestre.clasesPromedio) * 100))}% vs trimestre
            </p>
          </div>
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-[#A1A1AA]">Ingresos</span>
              <span className="text-[#F5F5F7] font-medium">{formatCLP(ingresosMes)} <span className="text-[10px] text-[#A1A1AA]">/ prom. {formatCLP(trimestre.ingresosPromedio)}</span></span>
            </div>
            <ProgressBar value={ingresosMes} max={Math.max(ingresosMes, trimestre.ingresosPromedio) * 1.2} size="md" />
            <p className={`text-[10px] mt-1 ${ingresosMes >= trimestre.ingresosPromedio ? 'text-emerald-400' : 'text-amber-400'}`}>
              {ingresosMes >= trimestre.ingresosPromedio ? '▲' : '▼'} {Math.abs(Math.round(((ingresosMes - trimestre.ingresosPromedio) / trimestre.ingresosPromedio) * 100))}% vs trimestre
            </p>
          </div>
        </div>
      </Card>

      {/* === BÚSQUEDA Y CARDS DE ALUMNAS === */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-[#F5F5F7]">👩‍🎓 Alumnas</h3>
        </div>
        <SearchBar
          value={clientSearch}
          onChange={setClientSearch}
          placeholder="Buscar alumna por nombre..."
          className="mb-4"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filteredClients.map((client) => {
            const statusColor = {
              [STATUS.ACTIVA]: 'border-emerald-500/40',
              [STATUS.POR_VENCER]: 'border-amber-500/40',
              [STATUS.VENCIDA]: 'border-[#FF2A85]/40',
            };
            const statusVariant = {
              [STATUS.ACTIVA]: 'success',
              [STATUS.POR_VENCER]: 'warning',
              [STATUS.VENCIDA]: 'danger',
            };
            return (
              <div
                key={client.id}
                className={`glass-base rounded-xl border-2 ${statusColor[client.status] || 'border-white/10'} p-4 flex flex-col items-center text-center hover:bg-white/[0.06] hover:border-white/20 hover:shadow-lg transition-all`}
              >
                <div className="relative mb-3">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/20 to-transparent blur-sm" />
                  <img
                    src={client.avatar}
                    alt={client.name}
                    className="relative w-14 h-14 rounded-full object-cover ring-2 ring-purple-500/30 glass-glow"
                  />
                </div>
                <p className="text-xs font-medium text-[#F5F5F7] truncate w-full">{client.name}</p>
                <p className="text-[10px] text-[#A1A1AA] mb-1.5">{client.discipline}</p>
                <Badge variant={statusVariant[client.status]}>{client.status}</Badge>
                {client.creditsRemaining !== null && (
                  <p className="text-[10px] text-[#A1A1AA] mt-1">{client.creditsRemaining}/{client.creditsTotal} créditos</p>
                )}
              </div>
            );
          })}
        </div>
        {filteredClients.length === 0 && (
          <p className="text-center text-sm text-[#A1A1AA] py-4">No se encontraron alumnas.</p>
        )}
      </div>

      {/* === HORARIOS DEL DÍA === */}
      <Card variant="elevated" padding="lg" hover>
        <h3 className="text-sm font-bold text-[#F5F5F7] mb-4">
          🗓️ Horario de hoy — <span className="text-purple-400 capitalize">{todayName}</span>
        </h3>
        {todayClasses.length > 0 ? (
          <div className="space-y-2">
            {todayClasses.map((cls) => (
              <div
                key={cls.id}
                className="flex items-center justify-between glass-base rounded-lg px-4 py-3 hover:bg-white/[0.06] hover:border-white/20 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-1 h-10 rounded-full bg-purple-500" />
                  <div>
                    <p className="text-sm font-medium text-[#F5F5F7]">
                      {cls.discipline} — <span className="text-purple-300">{cls.level}</span>
                    </p>
                    <p className="text-[10px] text-[#A1A1AA]">
                      {cls.room} · Inst. {cls.instructor}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-[#F5F5F7]">{cls.time}</p>
                  <div className="flex items-center gap-1.5 justify-end mt-0.5">
                    <Badge variant={cls.enrolled >= cls.capacity ? 'warning' : 'success'}>
                      {cls.enrolled}/{cls.capacity}
                    </Badge>
                    {cls.waitlist > 0 && (
                      <span className="text-[10px] text-amber-400">+{cls.waitlist}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#A1A1AA] text-center py-4">No hay clases programadas para hoy.</p>
        )}
      </Card>

      {/* === GRILLA SEMANAL RESUMIDA === */}
      <Card variant="elevated" padding="lg">
        <h3 className="text-sm font-bold text-[#F5F5F7] mb-4">📋 Resumen semanal</h3>
        <div className="overflow-x-auto">
          <div className="grid grid-cols-6 gap-2 min-w-[600px]">
            {DAYS.map((day) => {
              const dayClasses = studioClasses.filter((c) => c.day === day && c.status !== CLASS_STATUS.CANCELADA);
              return (
                <div key={day} className="space-y-2">
                  <div className="glass-base rounded-lg px-2 py-1.5 text-center border border-white/10">
                    <p className="text-[10px] text-[#A1A1AA] uppercase font-medium">{day.slice(0, 3)}</p>
                    <p className="text-xs text-purple-400 font-bold">{dayClasses.length}</p>
                  </div>
                  {dayClasses.slice(0, 3).map((cls) => (
                    <div key={cls.id} className="glass-base rounded-md p-1.5 text-center border border-white/5">
                      <p className="text-[9px] font-medium text-[#F5F5F7] truncate">{cls.discipline}</p>
                      <p className="text-[8px] text-[#A1A1AA]">{cls.time.split(' - ')[0]}</p>
                      <p className="text-[8px] text-purple-300 truncate">{cls.instructor.split(' ')[0]}</p>
                    </div>
                  ))}
                  {dayClasses.length > 3 && (
                    <p className="text-[8px] text-center text-[#A1A1AA]">+{dayClasses.length - 3} más</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* === DOS COLUMNAS: ALERTAS + INSTRUCTORES === */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Alertas */}
        <Card variant="elevated" padding="lg">
          <h3 className="text-sm font-bold text-[#F5F5F7] mb-3">⚠️ Alertas</h3>
          <div className="space-y-2.5">
            {studioMemberships.filter((m) => m.status === MEMBERSHIP_STATUS.POR_VENCER).length > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#A1A1AA]">Membresías por vencer</span>
                <Badge variant="warning">{studioMemberships.filter((m) => m.status === MEMBERSHIP_STATUS.POR_VENCER).length}</Badge>
              </div>
            )}
            {studioMemberships.filter((m) => m.status === MEMBERSHIP_STATUS.VENCIDO).length > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#A1A1AA]">Membresías vencidas</span>
                <Badge variant="danger">{studioMemberships.filter((m) => m.status === MEMBERSHIP_STATUS.VENCIDO).length}</Badge>
              </div>
            )}
            {studioClasses.filter((c) => c.status === CLASS_STATUS.LLENA).length > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#A1A1AA]">Clases con cupo lleno</span>
                <Badge variant="warning">{studioClasses.filter((c) => c.status === CLASS_STATUS.LLENA).length}</Badge>
              </div>
            )}
            {studioPayments.filter((p) => p.status === PAYMENT_STATUS.VENCIDO).length > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#A1A1AA]">Pagos vencidos</span>
                <Badge variant="danger">{studioPayments.filter((p) => p.status === PAYMENT_STATUS.VENCIDO).length}</Badge>
              </div>
            )}
            {studioMemberships.filter((m) => m.status === MEMBERSHIP_STATUS.POR_VENCER).length === 0 &&
              studioClasses.filter((c) => c.status === CLASS_STATUS.LLENA).length === 0 &&
              studioPayments.filter((p) => p.status === PAYMENT_STATUS.VENCIDO).length === 0 && (
                <p className="text-xs text-emerald-400">Todo en orden ✓</p>
              )}
          </div>
        </Card>

        {/* Instructores */}
        <Card variant="elevated" padding="lg">
          <h3 className="text-sm font-bold text-[#F5F5F7] mb-3">👩‍🏫 Equipo</h3>
          <div className="space-y-3">
            {studioInstructors.filter((i) => i.status === 'Activa').map((inst) => (
              <div key={inst.id} className="glass-base flex items-center gap-3 p-3 rounded-lg border border-white/5 hover:bg-white/[0.06] hover:border-white/20 transition-all">
                <Avatar src={inst.avatar} name={inst.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-[#F5F5F7] truncate">{inst.name}</p>
                  <p className="text-[10px] text-[#A1A1AA]">{inst.disciplines.join(' · ')}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-purple-400">{inst.studentsCount} alumnas</p>
                  <p className="text-[8px] text-[#A1A1AA]">{inst.schedule.length} bloques</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
