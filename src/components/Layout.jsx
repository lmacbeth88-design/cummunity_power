import { useState } from 'react';
import { useAuth, ROLES } from '../context/AuthContext';
import StudioSelector from './StudioSelector';
import { Avatar, Button } from './ui';
import MessagingView from '../modules/messaging/MessagingView';
import CommunityView from '../modules/community/CommunityView';
import StoreView from '../modules/store/StoreView';

/**
 * Layout principal de Community Power (zona premium / logueada).
 * Adapta la navegación según el rol del usuario.
 */

const SECTIONS = {
  PANEL: 'panel',
  COMUNIDAD: 'comunidad',
  CHAT: 'chat',
  TIENDA: 'tienda',
};

// Tabs del panel según rol
function getPanelTabs(role) {
  switch (role) {
    case ROLES.ADMIN_GENERAL:
      return ['Dashboard', 'Estudios', 'Alumnas', 'Clases', 'Paquetes', 'Instructores', 'Pagos'];
    case ROLES.ADMIN_ESTUDIO:
      return ['Dashboard', 'Alumnas', 'Clases', 'Paquetes', 'Instructores', 'Pagos'];
    case ROLES.INSTRUCTOR:
      return ['Mi Panel', 'Mis Clases', 'Mensajes'];
    case ROLES.ALUMNA:
      return ['Mi Panel', 'Mis Horarios', 'Mensajes'];
    default:
      return ['Dashboard'];
  }
}

export default function Layout({ children, views = {} }) {
  const { currentUser, logout, canAccessCommunity, canAccessChat, canManageStudio, updateProfile } = useAuth();
  const [activeSection, setActiveSection] = useState(SECTIONS.PANEL);
  const panelTabs = getPanelTabs(currentUser?.role);
  const [activePanelTab, setActivePanelTab] = useState(panelTabs[0]);

  // Modal de edición de perfil (foto y nombre)
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [newName, setNewName] = useState(currentUser?.name || '');
  const [newAvatar, setNewAvatar] = useState(currentUser?.avatar || '');

  // Secciones disponibles según permisos
  const sections = [
    { key: SECTIONS.PANEL, label: canManageStudio ? 'Panel Estudio' : 'Mi Panel' },
    ...(canAccessCommunity ? [{ key: SECTIONS.COMUNIDAD, label: 'Comunidad' }] : []),
    ...(canAccessChat ? [{ key: SECTIONS.CHAT, label: 'Chat' }] : []),
    { key: SECTIONS.TIENDA, label: 'Tienda' },
  ];

  return (
    <div className="min-h-screen bg-[#12111D] text-[#F5F5F7] flex flex-col">
      {/* Header principal - Glass */}
      <header className="glass-elevated px-4 py-3 flex items-center justify-between sticky top-0 z-50 border-b border-white/20 shadow-lg shadow-purple-500/5">
        <h1 className="text-xl font-bold tracking-tight">
          Community<span className="text-purple-400"> Power</span>
        </h1>

        {/* Navegación secciones (desktop) */}
        <nav className="hidden md:flex items-center gap-1">
          {sections.map((section) => (
            <button
              key={section.key}
              onClick={() => setActiveSection(section.key)}
              className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                activeSection === section.key
                  ? 'bg-purple-500/20 text-purple-400 font-medium glass-glow-cyan'
                  : 'text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/[0.05] hover:border-white/10 glass-hover'
              }`}
            >
              {section.label}
            </button>
          ))}
        </nav>

        {/* Derecha: Selector + Usuario + Logout */}
        <div className="flex items-center gap-3">
          {canManageStudio && <StudioSelector />}
          <div
            className="hidden sm:flex items-center gap-2 cursor-pointer"
            onClick={() => {
              setNewName(currentUser?.name || '');
              setNewAvatar(currentUser?.avatar || '');
              setEditProfileOpen(true);
            }}
          >
            <Avatar src={currentUser?.avatar} name={currentUser?.name || ''} size="xs" />
            <div className="hidden lg:block">
              <span className="text-xs text-[#F5F5F7]">{currentUser?.name}</span>
              <span className="text-[10px] text-[#A1A1AA] ml-2 capitalize">
                {currentUser?.role?.replace('_', ' ')}
              </span>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={logout} className="glass-hover">Salir</Button>
        </div>
      </header>

      {/* Sub-navegación del Panel */}
      {activeSection === SECTIONS.PANEL && (
        <div className="glass-base px-4 py-2 border-b border-white/10 overflow-x-auto">
          <div className="flex gap-1 min-w-max">
            {panelTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActivePanelTab(tab)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activePanelTab === tab
                    ? 'bg-[#FF2A85]/10 text-[#FF2A85] border border-[#FF2A85]/30 glass-glow'
                    : 'text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/[0.05] hover:border-white/10 glass-hover'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Contenido principal */}
      <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
        {activeSection === SECTIONS.PANEL && (views[activePanelTab] || children)}
        {activeSection === SECTIONS.COMUNIDAD && (
          <CommunityView />
        )}
        {activeSection === SECTIONS.CHAT && (
          <MessagingView />
        )}
        {activeSection === SECTIONS.TIENDA && (
          <StoreView />
        )}
      </main>

      {/* Nav móvil bottom - Glass */}
      <footer className="md:hidden glass-base px-2 py-2 flex justify-around text-[10px] text-[#A1A1AA] border-t border-white/10 sticky bottom-0">
        {[
          { key: SECTIONS.PANEL, label: 'Panel', icon: '🏠' },
          ...(canAccessCommunity ? [{ key: SECTIONS.COMUNIDAD, label: 'Comunidad', icon: '👥' }] : []),
          ...(canAccessChat ? [{ key: SECTIONS.CHAT, label: 'Chat', icon: '💬' }] : []),
          { key: SECTIONS.TIENDA, label: 'Tienda', icon: '🛍️' },
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => setActiveSection(item.key)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all ${
              activeSection === item.key ? 'text-purple-400 glass-glow-cyan' : 'text-[#A1A1AA] hover:text-[#F5F5F7] glass-hover'
            }`}
          >
            <span className="text-base">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </footer>

      {/* Modal: Editar foto y nombre de perfil */}
      {editProfileOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={(e) => {
          if (e.target === e.currentTarget) setEditProfileOpen(false);
        }}>
          <div className="bg-[#1a1924] rounded-2xl p-6 w-full max-w-sm border border-white/10 shadow-2xl glass-glow-cyan mx-4">
            <h2 className="text-lg font-bold text-[#F5F5F7] mb-4">Editar perfil</h2>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <Avatar src={newAvatar || undefined} name={newName} size="lg" className="cursor-pointer" />
                <button
                  type="button"
                  onClick={() => setNewAvatar('')}
                  className="absolute bottom-0 right-0 bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-purple-500"
                  title="Quitar foto"
                >
                  ✕
                </button>
              </div>
              <div className="flex-1">
                <label className="block text-xs text-[#A1A1AA] mb-1">URL de la foto (avatar)</label>
                <input
                  type="text"
                  value={newAvatar}
                  onChange={(e) => setNewAvatar(e.target.value)}
                  placeholder="https://ejemplo.com/foto.jpg"
                  className="w-full bg-[#12111D] border border-white/20 rounded-lg px-3 py-2 text-sm text-[#F5F5F7] focus:border-purple-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-xs text-[#A1A1AA] mb-1">Nombre</label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Tu nombre"
                className="w-full bg-[#12111D] border border-white/20 rounded-lg px-3 py-2 text-sm text-[#F5F5F7] focus:border-purple-400 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" size="sm" onClick={() => setEditProfileOpen(false)}>Cancelar</Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  updateProfile({ name: newName.trim() || undefined, avatar: newAvatar.trim() || undefined });
                  setEditProfileOpen(false);
                }}
              >
                Guardar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
