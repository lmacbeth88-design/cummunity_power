import { useState } from 'react';
import { Button } from '../../components/ui';
import { mockPublicStudios, mockPromos, mockEvents } from './data/mockPublicContent';
import StudioCarousel from './components/StudioCarousel';
import StudioCard from './components/StudioCard';
import PromoCard from './components/PromoCard';
import EventCard from './components/EventCard';
import StoreView from '../store/StoreView';

/**
 * Dashboard público de Community Power.
 * Accesible sin login.
 *
 * Estructura:
 * - Menú lateral: imagen de plataforma + lista de estudios socios
 * - Carrusel automático de logos/fotos de estudios
 * - Menú superior derecha: Tienda, Promos, Eventos, Login
 * - Post-login: se liberan Chat y Comunidad
 */
export default function PublicDashboard({ onLogin, onStudioSelect }) {
  const [activeSection, setActiveSection] = useState('inicio');

  return (
    <div className="min-h-screen bg-[#12111D] flex">
      {/* === Menú lateral (desktop) === */}
      <aside className="hidden md:flex flex-col w-64 glass-base border-r border-white/10 shrink-0">
        {/* Logo plataforma */}
        <div className="p-4 pb-3 border-b border-white/10">
          <h1 className="text-xl font-bold text-[#F5F5F7]">
            Community<span className="text-purple-400"> Power</span>
          </h1>
          <p className="text-[10px] text-[#A1A1AA] mt-1">Conecta · Entrena · Crece</p>
        </div>

        {/* Lista de estudios */}
        <nav className="flex-1 overflow-y-auto p-2">
          <p className="text-[10px] text-[#A1A1AA] uppercase tracking-wider font-medium px-3 py-2">
            Estudios Socios
          </p>
          {mockPublicStudios.map((studio) => (
            <StudioCard
              key={studio.id}
              studio={studio}
              compact
              onClick={onStudioSelect}
            />
          ))}
        </nav>

        {/* CTA en sidebar */}
        <div className="p-4 border-t border-white/10">
          <Button variant="primary" size="sm" fullWidth onClick={onLogin}>
            Acceso Premium
          </Button>
        </div>
      </aside>

      {/* === Contenido principal === */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header superior */}
        <header className="glass-elevated px-4 py-3 flex items-center justify-between border-b border-white/20 shadow-lg shadow-purple-500/5 sticky top-0 z-50">
          {/* Logo móvil */}
          <h1 className="md:hidden text-lg font-bold text-[#F5F5F7]">
            Community<span className="text-purple-400"> Power</span>
          </h1>
          <div className="hidden md:block" />

          {/* Menú superior derecha */}
          <nav className="flex items-center gap-1">
            {[
              { key: 'inicio', label: 'Inicio', mobileOnly: false },
              { key: 'tienda', label: '🛍️ Tienda', mobileOnly: false },
              { key: 'promos', label: '🏷️ Promos', mobileOnly: false },
              { key: 'eventos', label: '📅 Eventos', mobileOnly: false },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setActiveSection(item.key)}
                className={`px-2.5 py-1.5 rounded-lg text-xs transition-all ${
                  activeSection === item.key
                    ? 'bg-purple-500/20 text-purple-400 font-medium glass-glow-cyan'
                    : 'text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/[0.05] glass-hover'
                }`}
              >
                {item.label}
              </button>
            ))}
            <Button variant="primary" size="sm" onClick={onLogin}>
              Login
            </Button>
          </nav>
        </header>

        {/* Contenido dinámico */}
        <main className="flex-1 p-4 md:p-8 max-w-6xl mx-auto w-full overflow-y-auto">

          {/* === INICIO === */}
          {activeSection === 'inicio' && (
            <div className="space-y-8">
              {/* Hero / Carrusel */}
              <StudioCarousel onStudioClick={onStudioSelect} />

              {/* Estudios destacados */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-bold text-[#F5F5F7]">Estudios Destacados</h2>
                  <button
                    onClick={() => setActiveSection('estudios')}
                    className="text-[10px] text-purple-400 hover:underline"
                  >
                    Ver todos →
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mockPublicStudios
                    .filter((s) => s.featured)
                    .map((studio) => (
                      <StudioCard key={studio.id} studio={studio} onClick={onStudioSelect} />
                    ))}
                </div>
              </section>

              {/* Promos destacadas */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-bold text-[#F5F5F7]">🔥 Promociones Activas</h2>
                  <button
                    onClick={() => setActiveSection('promos')}
                    className="text-[10px] text-purple-400 hover:underline"
                  >
                    Ver todas →
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mockPromos
                    .filter((p) => p.featured)
                    .map((promo) => (
                      <PromoCard key={promo.id} promo={promo} />
                    ))}
                </div>
              </section>

              {/* Eventos próximos */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-bold text-[#F5F5F7]">📅 Próximos Eventos</h2>
                  <button
                    onClick={() => setActiveSection('eventos')}
                    className="text-[10px] text-purple-400 hover:underline"
                  >
                    Ver todos →
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {mockEvents
                    .filter((e) => e.featured)
                    .slice(0, 3)
                    .map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                </div>
              </section>

              {/* CTA Final */}
              <section className="glass-neon rounded-2xl border border-[#FF2A85]/20 p-8 text-center">
                <h2 className="text-lg font-bold text-[#F5F5F7] mb-2">¿Eres dueño de un estudio o gimnasio?</h2>
                <p className="text-sm text-[#A1A1AA] mb-4 max-w-md mx-auto">
                  Únete a Community Power. Gestiona tu negocio, conecta con una comunidad activa y llega a más alumnas.
                </p>
                <Button variant="primary" size="lg" onClick={onLogin}>
                  Únete como socio
                </Button>
              </section>
            </div>
          )}

          {/* === TIENDA === */}
          {activeSection === 'tienda' && (
            <StoreView />
          )}

          {/* === PROMOS === */}
          {activeSection === 'promos' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-[#F5F5F7]">🏷️ Todas las Promociones</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockPromos.map((promo) => (
                  <PromoCard key={promo.id} promo={promo} />
                ))}
              </div>
            </div>
          )}

          {/* === EVENTOS === */}
          {activeSection === 'eventos' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-[#F5F5F7]">📅 Todos los Eventos</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {mockEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </div>
          )}

          {/* === ESTUDIOS (todos) === */}
          {activeSection === 'estudios' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-[#F5F5F7]">Todos los Estudios</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockPublicStudios.map((studio) => (
                  <StudioCard key={studio.id} studio={studio} onClick={onStudioSelect} />
                ))}
              </div>
            </div>
          )}
        </main>

        {/* Nav móvil bottom (público) */}
        <footer className="md:hidden glass-base px-2 py-2 flex justify-around text-[10px] text-[#A1A1AA] border-t border-white/10 sticky bottom-0">
          {[
            { key: 'inicio', label: 'Inicio', icon: '🏠' },
            { key: 'tienda', label: 'Tienda', icon: '🛍️' },
            { key: 'promos', label: 'Promos', icon: '🏷️' },
            { key: 'eventos', label: 'Eventos', icon: '📅' },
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
          <button
            onClick={onLogin}
            className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg text-purple-400"
          >
            <span className="text-base">🔑</span>
            <span>Login</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
