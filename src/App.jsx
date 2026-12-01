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

function PlaceholderView({ title, description }) {
  return (
    <div className="flex items-center justify-center h-64 rounded-xl border border-dashed border-white/10">
      <div className="text-center">
        <p className="text-[#F5F5F7] font-medium mb-1">{title}</p>
        <p className="text-[#A1A1AA] text-sm">{description}</p>
      </div>
    </div>
  );
}

function AuthenticatedApp() {
  const { currentUser } = useAuth();

  // Determinar qué dashboard mostrar según rol
  const getDashboard = () => {
    switch (currentUser?.role) {
      case ROLES.INSTRUCTOR:
        return <InstructorDashboard />;
      case ROLES.ALUMNA:
        return <AlumnaDashboard />;
      default:
        return <DashboardView />;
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
