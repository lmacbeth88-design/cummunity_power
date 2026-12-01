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
    avatar: 'https://i.pravatar.cc/150?img=60',
    pin: '1234',
  },
  {
    id: 'admin-002',
    role: ROLES.ADMIN_ESTUDIO,
    studioId: 'studio-002',
    name: 'Paula Navarro',
    email: 'paula@skypolenorte.cl',
    avatar: 'https://i.pravatar.cc/150?img=61',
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

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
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
