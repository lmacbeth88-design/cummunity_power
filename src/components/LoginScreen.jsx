import { useState } from 'react';
import { useAuth, mockUsers, ROLES } from '../context/AuthContext';
import { Button, Input } from './ui';

/**
 * Pantalla de login con roles múltiples y recuperación de PIN.
 * Accesible desde el botón "Login" del dashboard público.
 */
export default function LoginScreen({ onBack }) {
  const { login, requestPasswordReset, resetPassword } = useAuth();
  const [identifier, setIdentifier] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Flujo de recuperación de PIN
  const [resetMode, setResetMode] = useState(false); // false = login, true = recuperación
  const [resetStep, setResetStep] = useState('request'); // 'request' | 'confirm' | 'success'
  const [resetEmail, setResetEmail] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPin, setNewPin] = useState('');
  const [resetError, setResetError] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [devToken, setDevToken] = useState(''); // solo para entorno mock

  const roleLabel = {
    [ROLES.ADMIN_GENERAL]: '👑 Admin General',
    [ROLES.ADMIN_ESTUDIO]: '🏢 Admin Estudio',
    [ROLES.INSTRUCTOR]: '👩‍🏫 Instructora',
    [ROLES.ALUMNA]: '🎓 Alumna',
  };

  const handleLoginSubmit = (e) => {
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

  const handleResetRequest = (e) => {
    e.preventDefault();
    setResetError('');
    setResetLoading(true);

    setTimeout(() => {
      const result = requestPasswordReset(resetEmail);
      if (!result.success) {
        setResetError(result.error);
        setResetLoading(false);
        return;
      }

      // En entorno mock, guardamos el token para probar el reseteo
      if (result.__devToken) {
        setDevToken(result.__devToken);
      }

      setResetStep('confirm');
      setResetLoading(false);
    }, 600);
  };

  const handleResetConfirm = (e) => {
    e.preventDefault();
    setResetError('');
    setResetLoading(true);

    setTimeout(() => {
      const token = resetToken || devToken;
      const result = resetPassword(token, newPin);
      if (!result.success) {
        setResetError(result.error);
        setResetLoading(false);
        return;
      }

      setResetStep('success');
      setResetLoading(false);
    }, 600);
  };

  const backToLogin = () => {
    setResetMode(false);
    setResetStep('request');
    setResetEmail('');
    setResetToken('');
    setNewPin('');
    setResetError('');
    setDevToken('');
  };

  if (resetMode) {
    return (
      <div className="min-h-screen bg-[#12111D] flex items-center justify-center p-4">
        <div className="w-full max-w-sm space-y-8">
          {/* Logo */}
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-[#F5F5F7]">
              Community<span className="text-purple-400"> Power</span>
            </h1>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              {resetStep === 'success' ? 'PIN restablecido' : 'Recuperar PIN'}
            </p>
          </div>

          <div className="bg-[#1E1D2B] rounded-2xl p-6 border border-white/5 shadow-xl space-y-5">
            {resetStep === 'request' && (
              <form onSubmit={handleResetRequest} className="space-y-4">
                <p className="text-sm text-[#A1A1AA]">
                  Ingresa el correo electrónico asociado a tu cuenta para recibir el enlace de recuperación.
                </p>
                <Input
                  label="Correo electrónico"
                  type="email"
                  value={resetEmail}
                  onChange={setResetEmail}
                  placeholder="tu@correo.cl"
                />
                {resetError && (
                  <p className="text-xs text-[#FF2A85] text-center">{resetError}</p>
                )}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={!resetEmail || resetLoading}
                >
                  {resetLoading ? 'Enviando...' : 'Enviar enlace'}
                </Button>
              </form>
            )}

            {resetStep === 'confirm' && (
              <form onSubmit={handleResetConfirm} className="space-y-4">
                <p className="text-sm text-[#A1A1AA]">
                  Ingresa el token de recuperación y tu nuevo PIN (mínimo 4 dígitos).
                </p>
                <Input
                  label="Token de recuperación"
                  type="text"
                  value={resetToken}
                  onChange={setResetToken}
                  placeholder="Ingresa el token recibido"
                />
                {/* En entorno mock se muestra el token generado para probar */}
                {devToken && (
                  <div className="bg-[#1D1B2A] rounded-lg p-3 border border-white/5">
                    <p className="text-[9px] text-[#A1A1AA] uppercase mb-1">Token (modo desarrollo):</p>
                    <code className="text-xs text-[#F5F5F7] break-all">{devToken}</code>
                  </div>
                )}
                <Input
                  label="Nuevo PIN"
                  type="password"
                  value={newPin}
                  onChange={setNewPin}
                  placeholder="••••"
                />
                {resetError && (
                  <p className="text-xs text-[#FF2A85] text-center">{resetError}</p>
                )}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={!resetToken || !newPin || resetLoading}
                >
                  {resetLoading ? 'Restableciendo...' : 'Restablecer PIN'}
                </Button>
              </form>
            )}

            {resetStep === 'success' && (
              <div className="text-center space-y-4">
                <div className="text-4xl text-emerald-400">✅</div>
                <h3 className="text-lg font-bold text-[#F5F5F7]">PIN restablecido</h3>
                <p className="text-sm text-[#A1A1AA]">
                  Tu nuevo PIN ya está activo. Usa tus credenciales para ingresar.
                </p>
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={backToLogin}
                >
                  Volver al login
                </Button>
              </div>
            )}
          </div>

          <Button
            variant="ghost"
            size="md"
            fullWidth
            onClick={backToLogin}
          >
            ← Volver al login
          </Button>
        </div>
      </div>
    );
  }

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
          onSubmit={handleLoginSubmit}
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

          <div className="flex items-center justify-between text-xs">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setResetMode(true)}
            >
              ¿Olvidaste tu PIN?
            </Button>
            <span className="text-[#A1A1AA]">
              {loading ? 'Verificando...' : ''}
            </span>
          </div>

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
