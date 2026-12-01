import { useState } from 'react';
import './App.css';
import { AuthProvider, useAuth, ROLES } from './context/AuthContext';
import { StudioProvider } from './context/StudioContext';
import { DataProvider } from './context/DataContext';
import Layout from './components/Layout';
import LoginScreen from './components/LoginScreen';
import PublicDashboard from './modules/public/PublicDashboard';
import DashboardView from './modules/dashboard/DashboardView';
import InstructorDashboard from './modules/dashboard/InstructorDashboard';
import AlumnaDashboard from './modules/dashboard/AlumnaDashboard';
import ClientsView from './modules/clients/ClientsView';
import InstructorsView from './modules/clients/InstructorsView';
import BillingView from './modules/billing/BillingView';
import ScheduleView from './modules/schedule/ScheduleView';
import MembershipsView from './modules/memberships/MembershipsView';
import MessagingView from './modules/messaging/MessagingView';
import StudiosView from './modules/admin/StudiosView';

function AuthenticatedApp() {
  const { currentUser } = useAuth();

  // Determinar qué dashboard mostrar según rol
  const getDashboard = () => {
    switch (currentUser?.role) {
      case ROLES.INSTRUCTOR:
        return <InstructorDashboard />;
      case ROLES.ALUMNA:
        return <AlumnaDashboard />;
      case ROLES.ADMIN_GENERAL:
        return <DashboardView />;
      default:
        // Admin de Estudio: dashboard propio de su estudio (sin gestión global)
        return <div className="p-4">
          <h2 className="text-lg font-bold text-[#F5F5F7]">Panel de tu estudio</h2>
          <p className="text-sm text-[#A1A1AA]">Gestiona tus alumnas, clases y pagos desde el menú lateral.</p>
        </div>;
    }
  };

  // Views según rol
  const getViews = () => {
    const base = {
      Dashboard: getDashboard(),
      'Mi Panel': getDashboard(),
    };

    switch (currentUser?.role) {
      case ROLES.ADMIN_GENERAL:
        return {
          ...base,
          Alumnas: <ClientsView />,
          Clases: <ScheduleView />,
          Paquetes: <MembershipsView />,
          Instructores: <InstructorsView />,
          Pagos: <BillingView />,
          Estudios: <StudiosView />,
        };
      case ROLES.ADMIN_ESTUDIO:
        return {
          ...base,
          Alumnas: <ClientsView />,
          Clases: <ScheduleView />,
          Paquetes: <MembershipsView />,
          Instructores: <InstructorsView />,
          Pagos: <BillingView />,
        };
      case ROLES.INSTRUCTOR:
        return {
          ...base,
          'Mis Clases': <ScheduleView />,
          Mensajes: <MessagingView />,
        };
      case ROLES.ALUMNA:
        return {
          ...base,
          'Mis Horarios': <ScheduleView />,
          Mensajes: <MessagingView />,
        };
      default:
        return base;
    }
  };

  return (
    <StudioProvider>
      <DataProvider>
        <Layout views={getViews()} />
      </DataProvider>
    </StudioProvider>
  );
}

function AppRouter() {
  const { isAuthenticated } = useAuth();
  const [showLogin, setShowLogin] = useState(false);

  if (isAuthenticated) return <AuthenticatedApp />;

  if (showLogin) return <LoginScreen onBack={() => setShowLogin(false)} />;

  return (
    <PublicDashboard
      onLogin={() => setShowLogin(true)}
      onStudioSelect={() => setShowLogin(true)}
    />
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
