import { useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Card, Avatar, Badge, MetricCard, ProgressBar } from '../../components/ui';
import { CLASS_STATUS, DAYS } from '../schedule/data/mockClasses';
import { MEMBERSHIP_STATUS, MEMBERSHIP_TYPE } from '../memberships/data/mockMemberships';

/**
 * Dashboard de la Alumna.
 * Muestra: estado de membresía, horarios, créditos, mensajes a instructores, anuncios.
 */
export default function AlumnaDashboard() {
  const { currentUser } = useAuth();
  const { clients, classes, memberships, instructors } = useData();

  // Datos de la alumna actual
  const myProfile = useMemo(() => {
    return clients.find(
      (c) => c.name === currentUser?.name && c.studioId === currentUser?.studioId
    );
  }, [clients, currentUser]);

  // Mi membresía
  const myMembership = useMemo(() => {
    return memberships.find(
      (m) => m.clientName === currentUser?.name && m.studioId === currentUser?.studioId
    );
  }, [memberships, currentUser]);

  // Clases del estudio (las que puedo tomar)
  const studioClasses = useMemo(() => {
    return classes.filter(
      (c) => c.studioId === currentUser?.studioId && c.status !== CLASS_STATUS.CANCELADA
    );
  }, [classes, currentUser]);

  // Instructores del estudio
  const myInstructors = useMemo(() => {
    return instructors.filter(
      (i) => i.studioId === currentUser?.studioId && i.status === 'Activa'
    );
  }, [instructors, currentUser]);

  // Día de hoy
  const todayName = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'][new Date().getDay()];
  const todayClasses = studioClasses.filter((c) => c.day === todayName);

  // Membresía info
  const isUnlimited = myMembership?.type === MEMBERSHIP_TYPE.MENSUAL;
  const daysLeft = myMembership
    ? Math.max(0, Math.ceil((new Date(myMembership.expirationDate) - new Date()) / (1000 * 60 * 60 * 24)))
    : 0;

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Avatar src={currentUser?.avatar || myProfile?.avatar} name={currentUser?.name || ''} size="lg" />
        <div>
          <h2 className="text-lg font-bold text-[#F5F5F7]">
            Hola, {currentUser?.name?.split(' ')[0]} 💜
          </h2>
          <p className="text-xs text-[#A1A1AA]">
            {new Date().toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
        </div>
      </div>

      {/* Estado de membresía */}
      {myMembership ? (
        <Card className="border-2 border-purple-500/20">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-[#F5F5F7]">{myMembership.planName}</h3>
              <p className="text-[10px] text-[#A1A1AA]">
                {isUnlimited ? 'Acceso ilimitado' : `${myMembership.creditsRemaining} créditos disponibles`}
              </p>
            </div>
            <Badge
              variant={
                myMembership.status === MEMBERSHIP_STATUS.ACTIVO ? 'success'
                  : myMembership.status === MEMBERSHIP_STATUS.POR_VENCER ? 'warning'
                    : 'danger'
              }
              dot
            >
              {myMembership.status}
            </Badge>
          </div>

          {!isUnlimited && (
            <div className="mb-3">
              <ProgressBar
                value={myMembership.creditsUsed}
                max={myMembership.creditsTotal}
                size="md"
                showLabel
              />
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-[#A1A1AA] pt-2 border-t border-white/5">
            <span>Vence: {new Date(myMembership.expirationDate).toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
            <span className={daysLeft <= 7 ? 'text-amber-400 font-medium' : ''}>
              {daysLeft} días restantes
            </span>
          </div>
        </Card>
      ) : (
        <Card>
          <p className="text-sm text-[#A1A1AA] text-center py-4">No tienes una membresía activa. Consulta en recepción.</p>
        </Card>
      )}

      {/* KPIs rápidos */}
      <div className="grid grid-cols-3 gap-3">
        <MetricCard
          label="Créditos"
          value={isUnlimited ? '∞' : (myMembership?.creditsRemaining ?? 0)}
          color="purple"
        />
        <MetricCard label="Clases hoy" value={todayClasses.length} color="emerald" />
        <MetricCard label="Días restantes" value={daysLeft} color={daysLeft <= 7 ? 'amber' : 'sky'} />
      </div>

      {/* Horario de hoy */}
      <Card padding="lg">
        <h3 className="text-sm font-bold text-[#F5F5F7] mb-4">
          🗓️ Clases disponibles hoy — <span className="text-purple-400 capitalize">{todayName}</span>
        </h3>
        {todayClasses.length > 0 ? (
          <div className="space-y-2">
            {todayClasses.map((cls) => (
              <div key={cls.id} className="flex items-center justify-between bg-white/5 rounded-lg px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className={`w-1 h-10 rounded-full ${cls.enrolled >= cls.capacity ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                  <div>
                    <p className="text-sm font-medium text-[#F5F5F7]">
                      {cls.discipline} — <span className="text-purple-300">{cls.level}</span>
                    </p>
                    <p className="text-[10px] text-[#A1A1AA]">{cls.room} · Inst. {cls.instructor}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-[#F5F5F7]">{cls.time}</p>
                  {cls.enrolled >= cls.capacity ? (
                    <Badge variant="warning">Llena</Badge>
                  ) : (
                    <Badge variant="success">{cls.capacity - cls.enrolled} cupos</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#A1A1AA] text-center py-4">No hay clases programadas hoy.</p>
        )}
      </Card>

      {/* Mi semana */}
      <Card padding="lg">
        <h3 className="text-sm font-bold text-[#F5F5F7] mb-4">📋 Horarios de la semana</h3>
        <div className="overflow-x-auto">
          <div className="grid grid-cols-6 gap-2 min-w-[500px]">
            {DAYS.map((day) => {
              const dayClasses = studioClasses.filter((c) => c.day === day);
              const isToday = day === todayName;
              return (
                <div key={day} className="space-y-1.5">
                  <div className={`rounded-lg px-2 py-1.5 text-center border ${isToday ? 'bg-purple-500/10 border-purple-500/30' : 'bg-[#1E1D2B] border-white/5'}`}>
                    <p className={`text-[10px] uppercase font-medium ${isToday ? 'text-purple-400' : 'text-[#A1A1AA]'}`}>{day.slice(0, 3)}</p>
                    <p className="text-xs text-[#F5F5F7] font-bold">{dayClasses.length}</p>
                  </div>
                  {dayClasses.slice(0, 3).map((cls) => (
                    <div key={cls.id} className={`rounded-md p-2 ${cls.enrolled >= cls.capacity ? 'bg-amber-500/5' : 'bg-white/5'}`}>
                      <p className="text-[10px] font-medium text-[#F5F5F7] truncate">{cls.discipline}</p>
                      <p className="text-[9px] text-[#A1A1AA]">{cls.time}</p>
                      <p className="text-[9px] text-purple-300 truncate">Inst. {cls.instructor.split(' ')[0]}</p>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Mis instructores (para mensajes) */}
      <Card padding="lg">
        <h3 className="text-sm font-bold text-[#F5F5F7] mb-4">👩‍🏫 Mis instructoras</h3>
        <div className="space-y-3">
          {myInstructors.map((inst) => (
            <div key={inst.id} className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2.5">
              <div className="flex items-center gap-3">
                <Avatar src={inst.avatar} name={inst.name} size="sm" />
                <div>
                  <p className="text-xs font-medium text-[#F5F5F7]">{inst.name}</p>
                  <p className="text-[10px] text-[#A1A1AA]">{inst.disciplines.join(' · ')}</p>
                </div>
              </div>
              <Badge variant="purple">💬 Mensaje</Badge>
            </div>
          ))}
        </div>
      </Card>

      {/* Anuncios / Consejos */}
      <Card padding="lg">
        <h3 className="text-sm font-bold text-[#F5F5F7] mb-3">📢 Anuncios del estudio</h3>
        <div className="space-y-2">
          <div className="bg-purple-500/5 rounded-lg p-3 border border-purple-500/10">
            <p className="text-xs text-[#F5F5F7] font-medium">¡Recuerda traer tu toalla!</p>
            <p className="text-[10px] text-[#A1A1AA] mt-0.5">Para las clases de Flexibilidad es obligatorio traer toalla personal.</p>
          </div>
          <div className="bg-purple-500/5 rounded-lg p-3 border border-purple-500/10">
            <p className="text-xs text-[#F5F5F7] font-medium">Workshop Pole Exotic — 22 agosto</p>
            <p className="text-[10px] text-[#A1A1AA] mt-0.5">Inscripciones abiertas con Carolina Paz. Nivel intermedio+. Cupos limitados.</p>
          </div>
        </div>
      </Card>
    </section>
  );
}
