import { useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Card, Avatar, Badge, MetricCard, ProgressBar } from '../../components/ui';
import { CLASS_STATUS, DAYS } from '../schedule/data/mockClasses';

/**
 * Dashboard del Instructor.
 * Muestra: horarios del día y semana, lista de alumnas, mensajes.
 */
export default function InstructorDashboard() {
  const { currentUser } = useAuth();
  const { classes, clients, memberships } = useData();

  // Clases de este instructor
  const myClasses = useMemo(() => {
    return classes.filter(
      (c) => c.instructor === currentUser?.name && c.status !== CLASS_STATUS.CANCELADA
    );
  }, [classes, currentUser]);

  // Alumnas del estudio (las que asisten a mis clases)
  const myStudents = useMemo(() => {
    return clients.filter((c) => c.studioId === currentUser?.studioId);
  }, [clients, currentUser]);

  // Día de hoy
  const todayName = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'][new Date().getDay()];
  const todayClasses = myClasses.filter((c) => c.day === todayName);

  // Métricas
  const totalClasses = myClasses.length;
  const totalStudents = myClasses.reduce((s, c) => s + c.enrolled, 0);
  const totalWaitlist = myClasses.reduce((s, c) => s + c.waitlist, 0);

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Avatar src={currentUser?.avatar} name={currentUser?.name || ''} size="lg" />
        <div>
          <h2 className="text-lg font-bold text-[#F5F5F7]">
            Hola, {currentUser?.name?.split(' ')[0]}
          </h2>
          <p className="text-xs text-[#A1A1AA]">
            Panel de instructora — {new Date().toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-3 gap-3">
        <MetricCard label="Clases/semana" value={totalClasses} color="purple" />
        <MetricCard label="Alumnas inscritas" value={totalStudents} color="emerald" />
        <MetricCard label="En espera" value={totalWaitlist} color="amber" />
      </div>

      {/* Horario de hoy */}
      <Card padding="lg">
        <h3 className="text-sm font-bold text-[#F5F5F7] mb-4">
          🗓️ Mis clases hoy — <span className="text-purple-400 capitalize">{todayName}</span>
        </h3>
        {todayClasses.length > 0 ? (
          <div className="space-y-2">
            {todayClasses.map((cls) => (
              <div key={cls.id} className="flex items-center justify-between bg-white/5 rounded-lg px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-10 rounded-full bg-purple-500" />
                  <div>
                    <p className="text-sm font-medium text-[#F5F5F7]">
                      {cls.discipline} — <span className="text-purple-300">{cls.level}</span>
                    </p>
                    <p className="text-[10px] text-[#A1A1AA]">{cls.room}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-[#F5F5F7]">{cls.time}</p>
                  <Badge variant={cls.enrolled >= cls.capacity ? 'warning' : 'success'}>
                    {cls.enrolled}/{cls.capacity}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#A1A1AA] text-center py-4">No tienes clases programadas hoy. ¡Descansa! 🧘</p>
        )}
      </Card>

      {/* Horario semanal */}
      <Card padding="lg">
        <h3 className="text-sm font-bold text-[#F5F5F7] mb-4">📋 Mi semana</h3>
        <div className="overflow-x-auto">
          <div className="grid grid-cols-6 gap-2 min-w-[500px]">
            {DAYS.map((day) => {
              const dayClasses = myClasses.filter((c) => c.day === day);
              const isToday = day === todayName;
              return (
                <div key={day} className="space-y-1.5">
                  <div className={`rounded-lg px-2 py-1.5 text-center border ${isToday ? 'bg-purple-500/10 border-purple-500/30' : 'bg-[#1E1D2B] border-white/5'}`}>
                    <p className={`text-[10px] uppercase font-medium ${isToday ? 'text-purple-400' : 'text-[#A1A1AA]'}`}>{day.slice(0, 3)}</p>
                    <p className="text-xs text-[#F5F5F7] font-bold">{dayClasses.length}</p>
                  </div>
                  {dayClasses.map((cls) => (
                    <div key={cls.id} className="bg-white/5 rounded-md p-2">
                      <p className="text-[10px] font-medium text-[#F5F5F7] truncate">{cls.discipline}</p>
                      <p className="text-[9px] text-purple-300">{cls.level}</p>
                      <p className="text-[9px] text-[#A1A1AA]">{cls.time}</p>
                      <p className="text-[9px] text-[#A1A1AA]">{cls.room}</p>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Mis alumnas */}
      <Card padding="lg">
        <h3 className="text-sm font-bold text-[#F5F5F7] mb-4">👩‍🎓 Alumnas del estudio</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {myStudents.slice(0, 8).map((student) => (
            <div key={student.id} className="flex items-center gap-2 bg-white/5 rounded-lg p-2">
              <Avatar src={student.avatar} name={student.name} size="sm" />
              <div className="min-w-0">
                <p className="text-[10px] font-medium text-[#F5F5F7] truncate">{student.name}</p>
                <p className="text-[8px] text-[#A1A1AA]">{student.discipline} · {student.level}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
