import { useState } from 'react';
import { useAuth, mockUsers, ROLES } from '../context/AuthContext';
import { Button, Input } from './ui';

/**
 * Pantalla de login con roles múltiples.
 * Accesible desde el botón "Login" del dashboard público.
 */
export default function LoginScreen({ onBack }) {
  const { login } = useAuth();
  const [identifier, setIdentifier] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const result = login(identifier, pin);
      if (!result.success) {
        setError(result.error);
      }
      setLoading(false);
    }, 600);
  };

  const roleLabel = {
    [ROLES.ADMIN_GENERAL]: '👑 Admin General',
    [ROLES.ADMIN_ESTUDIO]: '🏢 Admin Estudio',
    [ROLES.INSTRUCTOR]: '👩‍🏫 Instructora',
    [ROLES.ALUMNA]: '🎓 Alumna',
  };

  return (
    <div className="min-h-screen bg-[#12111D] flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-8">
        {/* Logo */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-[#F5F5F7]">
            Community<span className="text-purple-400"> Power</span>
          </h1>
          <p className="mt-2 text-sm text-[#A1A1AA]">Acceso Premium</p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#1E1D2B] rounded-2xl p-6 border border-white/5 shadow-xl space-y-5"
        >
          <div className="space-y-4">
            <Input
              label="ID o Email"
              type="text"
              value={identifier}
              onChange={setIdentifier}
              placeholder="admin-001 o email@ejemplo.cl"
            />
            <Input
              label="PIN de acceso"
              type="password"
              value={pin}
              onChange={setPin}
              placeholder="••••"
            />
          </div>

          {error && (
            <p className="text-xs text-[#FF2A85] text-center">{error}</p>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={!identifier || !pin || loading}
          >
            {loading ? 'Verificando...' : 'Ingresar'}
          </Button>

          {onBack && (
            <Button variant="ghost" size="md" fullWidth onClick={onBack}>
              ← Volver al inicio
            </Button>
          )}
        </form>

        {/* Credenciales demo */}
        <div className="bg-[#1D1B2A] rounded-xl p-4 border border-white/5">
          <p className="text-[10px] text-[#A1A1AA] uppercase tracking-wider mb-2 font-medium">
            Credenciales demo
          </p>
          <div className="space-y-1.5 text-xs text-[#A1A1AA] max-h-48 overflow-y-auto">
            {mockUsers.map((user) => (
              <div key={user.id} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="text-[10px]">{roleLabel[user.role]}</span>
                  <span className="text-[#F5F5F7]">{user.id}</span>
                </div>
                <span>PIN: {user.pin}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
