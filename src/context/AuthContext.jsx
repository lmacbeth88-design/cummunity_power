import { createContext, useContext, useState } from 'react';

// Roles del sistema
export const ROLES = {
  ADMIN_GENERAL: 'admin_general',
  ADMIN_ESTUDIO: 'admin_estudio',
  INSTRUCTOR: 'instructor',
  ALUMNA: 'alumna',
};

// Mock de todos los usuarios del sistema
export const mockUsers = [
  // Admin General (el cliente / dueño de la plataforma)
  {
    id: 'admin-general-001',
    role: ROLES.ADMIN_GENERAL,
    studioId: null, // acceso a todos
    name: 'Carlos Mendoza',
    email: 'carlos@communitypower.cl',
    avatar: 'https://i.pravatar.cc/150?img=68',
    pin: '0000',
  },
  // Admins de Estudio
  {
    id: 'admin-001',
    role: ROLES.ADMIN_ESTUDIO,
    studioId: 'studio-001',
    name: 'Andrea Molina',
    email: 'andrea@skypole.cl',
    avatar: null,
    pin: '1234',
  },
  {
    id: 'admin-002',
    role: ROLES.ADMIN_ESTUDIO,
    studioId: 'studio-002',
    name: 'Paula Navarro',
    email: 'paula@skypolenorte.cl',
    avatar: null,
    pin: '5678',
  },
  // Instructoras
  {
    id: 'instructor-001',
    role: ROLES.INSTRUCTOR,
    studioId: 'studio-002',
    name: 'Carolina Paz',
    email: 'carolina.paz@skypole.cl',
    avatar: 'https://i.pravatar.cc/150?img=47',
    pin: '1111',
  },
  {
    id: 'instructor-002',
    role: ROLES.INSTRUCTOR,
    studioId: 'studio-002',
    name: 'Fernanda Ríos',
    email: 'fernanda.rios@skypole.cl',
    avatar: 'https://i.pravatar.cc/150?img=48',
    pin: '2222',
  },
  {
    id: 'instructor-003',
    role: ROLES.INSTRUCTOR,
    studioId: 'studio-002',
    name: 'Rocío Alarcón',
    email: 'rocio.alarcon@skypole.cl',
    avatar: 'https://i.pravatar.cc/150?img=57',
    pin: '3333',
  },
  // Alumnas
  {
    id: 'alumna-001',
    role: ROLES.ALUMNA,
    studioId: 'studio-002',
    name: 'Valentina Reyes',
    email: 'valentina.reyes@gmail.com',
    avatar: 'https://i.pravatar.cc/150?img=1',
    pin: '4444',
  },
  {
    id: 'alumna-002',
    role: ROLES.ALUMNA,
    studioId: 'studio-002',
    name: 'Camila Fernández',
    email: 'camila.fernandez@gmail.com',
    avatar: 'https://i.pravatar.cc/150?img=5',
    pin: '5555',
  },
  {
    id: 'alumna-003',
    role: ROLES.ALUMNA,
    studioId: 'studio-002',
    name: 'Macarena Soto',
    email: 'macarena.soto@gmail.com',
    avatar: 'https://i.pravatar.cc/150?img=25',
    pin: '6666',
  },
];

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordResetRequests, setPasswordResetRequests] = useState([]);

  /**
   * Genera un token temporal para recuperación de PIN.
   */
  const generateResetToken = () =>
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15);

  /**
   * Solicita recuperación de PIN por email.
   * Busca al usuario por email y registra un token de reseteo.
   * (En producción enviaría un email real con el enlace de reseteo).
   */
  const requestPasswordReset = (email) => {
    const user = mockUsers.find((u) => u.email === email);
    if (!user) {
      // No revelar si el email existe o no (seguridad)
      return {
        success: true,
        message: 'Si el email está registrado, recibirás un enlace para restablecer tu PIN.',
      };
    }

    const token = generateResetToken();
    const expiresAt = Date.now() + 15 * 60 * 1000; // 15 minutos

    setPasswordResetRequests((prev) => [
      ...prev.filter((r) => r.userId !== user.id),
      { userId: user.id, email, token, expiresAt },
    ]);

    return {
      success: true,
      message: 'Se ha enviado un enlace de recuperación a tu correo.',
      // En entorno de desarrollo/mock se expone el token para probar:
      __devToken: token,
      __devUser: user,
    };
  };

  /**
   * Restablece el PIN de un usuario usando un token válido.
   */
  const resetPassword = (token, newPin) => {
    const request = passwordResetRequests.find(
      (r) => r.token === token && Date.now() < r.expiresAt
    );

    if (!request) {
      return { success: false, error: 'Token inválido o expirado' };
    }

    if (!newPin || newPin.length < 4) {
      return { success: false, error: 'El PIN debe tener al menos 4 dígitos' };
    }

    const userIndex = mockUsers.findIndex((u) => u.id === request.userId);
    if (userIndex === -1) {
      return { success: false, error: 'Usuario no encontrado' };
    }

    // Actualizar el PIN del usuario (mutación sobre el array mock)
    mockUsers[userIndex].pin = newPin;

    // Eliminar el token usado
    setPasswordResetRequests((prev) =>
      prev.filter((r) => r.token !== token)
    );

    return { success: true, message: 'PIN restablecido correctamente' };
  };

  /**
   * Login por ID o email + PIN.
   */
  const login = (identifier, pin) => {
    const user = mockUsers.find(
      (u) => u.id === identifier || u.email === identifier
    );
    if (!user) {
      return { success: false, error: 'Usuario no encontrado' };
    }
    if (user.pin !== pin) {
      return { success: false, error: 'PIN incorrecto' };
    }
    setCurrentUser(user);
    setIsAuthenticated(true);
    return { success: true, user };
  };

  /**
   * Registra un nuevo usuario con credenciales de login (email + PIN).
   * Control de acceso por rol:
   * - Admin General: puede crear cualquier rol con cualquier studioId
   * - Admin de Estudio: solo puede crear INSTRUCTOR o ALUMNA con su propio studioId
   *
   * Cuando el backend esté listo, esta función apuntará a la tabla de usuarios
   * donde se guardan los correos y credenciales.
   */
  const registerUser = (userData) => {
    const { email, pin, role, studioId, name } = userData;

    // Validar que el email no exista ya
    const emailExists = mockUsers.some((u) => u.email === email);
    if (emailExists) {
      return { success: false, error: 'El correo electrónico ya está registrado' };
    }

    // Validar PIN mínimo 4 dígitos
    if (!pin || pin.length < 4) {
      return { success: false, error: 'El PIN debe tener al menos 4 dígitos' };
    }

    // Control de acceso por rol del solicitante
    if (currentUser.role === ROLES.ADMIN_ESTUDIO) {
      // Admin de estudio solo puede crear instructores o alumnas de su propio estudio
      if (role !== ROLES.INSTRUCTOR && role !== ROLES.ALUMNA) {
        return {
          success: false,
          error: 'Solo puedes registrar instructores o alumnas',
        };
      }
      if (studioId !== currentUser.studioId) {
        return {
          success: false,
          error: 'Solo puedes registrar usuarios de tu propio estudio',
        };
      }
    }

    if (currentUser.role === ROLES.ADMIN_GENERAL) {
      // Admin general puede crear cualquier rol
      // Si no se especifica studioId para admin_estudio, queda null (acceso a todos)
    }

    const newUser = {
      id: `user-${Date.now()}`,
      role,
      studioId: studioId || null,
      name: name || email.split('@')[0],
      email,
      pin,
      avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
    };

    mockUsers.push(newUser);

    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  /**
   * Actualiza el nombre y/o foto de perfil del usuario autenticado.
   */
  const updateProfile = (updates) => {
    if (!currentUser) {
      return { success: false, error: 'Usuario no autenticado' };
    }

    setCurrentUser((prev) => ({
      ...prev,
      ...(updates.name !== undefined && { name: updates.name }),
      ...(updates.avatar !== undefined && { avatar: updates.avatar }),
    }));

    // También actualizar en mockUsers para persistencia en la sesión
    const userIndex = mockUsers.findIndex((u) => u.id === currentUser.id);
    if (userIndex !== -1) {
      mockUsers[userIndex] = {
        ...mockUsers[userIndex],
        ...(updates.name !== undefined && { name: updates.name }),
        ...(updates.avatar !== undefined && { avatar: updates.avatar }),
      };
    }

    return { success: true, user: currentUser };
  };

  // Helpers de permisos
  const isAdminGeneral = currentUser?.role === ROLES.ADMIN_GENERAL;
  const isAdminEstudio = currentUser?.role === ROLES.ADMIN_ESTUDIO;
  const isInstructor = currentUser?.role === ROLES.INSTRUCTOR;
  const isAlumna = currentUser?.role === ROLES.ALUMNA;

  const canManageStudio = isAdminGeneral || isAdminEstudio;
  const canAccessCommunity = isAuthenticated; // todos los logueados
  const canAccessChat = isAuthenticated;
  const canPublishEvents = isAdminGeneral || isAdminEstudio;
  const canManagePlatform = isAdminGeneral;

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated,
        login,
        logout,
        updateProfile,
        requestPasswordReset,
        resetPassword,
        registerUser,
        // Roles
        isAdminGeneral,
        isAdminEstudio,
        isInstructor,
        isAlumna,
        // Permisos
        canManageStudio,
        canAccessCommunity,
        canAccessChat,
        canPublishEvents,
        canManagePlatform,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
}
