import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useData } from '../../../context/DataContext';
import { Modal, Input, Select } from '../../../components/ui';
import { ROLES } from '../../../context/AuthContext';

/**
 * Modal para registrar nuevos usuarios con credenciales de login (email + PIN).
 *
 * Control de acceso:
 * - Admin General: puede crear cualquier rol (admin_estudio, instructor, alumna)
 * - Admin de Estudio: solo puede crear instructor o alumna de su propio estudio
 *
 * Cuando el backend esté listo, los datos de registro apuntan a la tabla de usuarios
 * donde se guardan los correos y credenciales.
 */
export default function UserRegistrationModal({
  open,
  onClose,
  onSaved,
  initialRole,
  initialStudioId,
}) {
  const { currentUser, registerUser, isAdminGeneral, isAdminEstudio } = useAuth();
  const { addClient, addInstructor } = useData();

  const [form, setForm] = useState({
    name: '',
    email: '',
    pin: '',
    role: initialRole || ROLES.INSTRUCTOR,
    studioId: initialStudioId || '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Determinar roles disponibles según quién registra
  const availableRoles = isAdminGeneral
    ? [
        { value: ROLES.ADMIN_ESTUDIO, label: '🏢 Administrador de Estudio' },
        { value: ROLES.INSTRUCTOR, label: '👩‍🏫 Instructora' },
        { value: ROLES.ALUMNA, label: '🎓 Alumna' },
      ]
    : isAdminEstudio
    ? [
        { value: ROLES.INSTRUCTOR, label: '👩‍🏫 Instructora' },
        { value: ROLES.ALUMNA, label: '🎓 Alumna' },
      ]
    : [];

  // Determinar si se muestra el selector de estudio
  const showStudioSelector = isAdminGeneral;

  const studios = [
    { id: 'studio-001', name: 'AR-T FIT' },
    { id: 'studio-002', name: 'Community Power Polanco' },
    { id: 'studio-003', name: 'Aerial Flow Studio' },
    { id: 'studio-004', name: 'FitPole Gym Naucalpan' },
  ];

  const handleSave = async () => {
    if (!form.name.trim()) {
      setError('El nombre es obligatorio');
      return;
    }
    if (!form.email.trim()) {
      setError('El correo electrónico es obligatorio');
      return;
    }
    if (!form.pin || form.pin.length < 4) {
      setError('El PIN debe tener al menos 4 dígitos');
      return;
    }

    // Si es admin general creando admin de estudio sin studioId, usar el del formulario
    const studioId =
      form.role === ROLES.ADMIN_ESTUDIO && !form.studioId
        ? null
        : form.studioId || currentUser?.studioId || null;

    setLoading(true);
    setError('');

    // Simular latencia de red (backend pendiente)
    await new Promise((resolve) => setTimeout(resolve, 800));

    const result = registerUser({
      email: form.email,
      pin: form.pin,
      role: form.role,
      studioId,
      name: form.name,
    });

    setLoading(false);

    if (!result.success) {
      setError(result.error);
      return;
    }

    // También dar de alta en DataContext (clientes o instructores)
    if (form.role === ROLES.ALUMNA) {
      addClient({
        studioId: studioId || currentUser?.studioId,
        name: form.name,
        email: form.email,
        phone: '',
        discipline: 'Pole Sport',
        level: 'Básico',
        status: 'Activa',
        creditsRemaining: null,
        creditsTotal: null,
        expirationDate: '',
        avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
      });
    } else if (form.role === ROLES.INSTRUCTOR) {
      addInstructor({
        studioId: studioId || currentUser?.studioId,
        name: form.name,
        email: form.email,
        phone: '',
        disciplines: ['Pole Sport'],
        level: 'Intermedio',
        status: 'Activa',
        schedule: [],
        studentsCount: 0,
        hireDate: new Date().toISOString().split('T')[0],
        avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
      });
    }

    onSaved?.(result.user);
    onClose();
  };

  const isDisabled =
    isAdminEstudio && form.role === ROLES.ADMIN_ESTUDIO;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Registrar Nuevo Usuario"
      confirmLabel="Registrar"
      onConfirm={handleSave}
    >
      <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
        <p className="text-sm text-[#A1A1AA]">
          Crea una nueva cuenta de acceso con correo electrónico y PIN.
        </p>

        <Input
          label="Nombre completo"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Ej: Andrea Molina"
        />

        <Input
          label="Correo electrónico"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="ejemplo@correo.cl"
        />

        <Input
          label="PIN de acceso"
          type="password"
          value={form.pin}
          onChange={(e) => setForm({ ...form, pin: e.target.value })}
          placeholder="•••• (mínimo 4 dígitos)"
        />

        {availableRoles.length > 1 && (
          <Select
            label="Rol"
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
            options={availableRoles}
          />
        )}

        {showStudioSelector && (
          <Select
            label="Estudio"
            value={form.studioId}
            onChange={(e) =>
              setForm({ ...form, studioId: e.target.value })
            }
            options={studios.map((s) => ({ value: s.id, label: s.name }))}
            placeholder="Seleccionar estudio"
          />
        )}

        {!showStudioSelector && isAdminEstudio && (
          <div className="bg-[#1D1B2A] rounded-lg p-3 border border-white/5">
            <p className="text-[9px] text-[#A1A1AA] uppercase mb-1">
              Estudio destino
            </p>
            <p className="text-xs text-[#F5F5F7]">
              {currentUser?.studioId === 'studio-001' ? 'AR-T FIT' : currentUser?.studioId === 'studio-002' ? 'Community Power Polanco' : currentUser?.studioId === 'studio-003' ? 'Aerial Flow Studio' : 'FitPole Gym Naucalpan'}
            </p>
            <p className="text-[9px] text-purple-400 mt-1">
              Los usuarios se crearán en tu estudio
            </p>
          </div>
        )}

        {isDisabled && (
          <p className="text-xs text-[#FF2A85]">
            Los administradores de estudio no pueden crear otros administradores.
          </p>
        )}

        {error && <p className="text-xs text-[#FF2A85] text-center">{error}</p>}
      </div>
    </Modal>
  );
}
