import { createContext, useContext, useState, useMemo } from 'react';
import { mockStudios as initialStudios, STUDIO_STATUS } from '../modules/admin/data/mockStudios';

const StudioContext = createContext(null);

export function StudioProvider({ children }) {
  const [studios, setStudios] = useState(initialStudios);
  const [currentStudio, setCurrentStudio] = useState(initialStudios[0]);

  // === ESTUDIO ACTUAL ===
  const switchStudio = (studioId) => {
    const studio = studios.find((s) => s.id === studioId);
    if (studio) setCurrentStudio(studio);
  };

  // === CRUD ESTUDIOS ===
  const addStudio = (studioData) => {
    const newStudio = {
      ...studioData,
      id: `studio-${Date.now()}`,
      status: STUDIO_STATUS.PENDIENTE,
      rating: 0,
      totalStudents: 0,
      totalInstructors: 0,
      monthlyRevenue: 0,
      joinDate: new Date().toISOString().split('T')[0],
    };
    setStudios((prev) => [...prev, newStudio]);
    return newStudio;
  };

  const updateStudio = (id, updates) => {
    setStudios((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
    // Si el estudio actual fue modificado, actualizarlo también
    if (currentStudio?.id === id) {
      setCurrentStudio((prev) => (prev?.id === id ? { ...prev, ...updates } : prev));
    }
  };

  const deleteStudio = (id) => {
    setStudios((prev) => prev.filter((s) => s.id !== id));
    // Si el estudio actual fue eliminado, cambiar al primero
    if (currentStudio?.id === id) {
      setCurrentStudio((_prev) => {
        const remaining = studios.filter((s) => s.id !== id);
        return remaining[0] || null;
      });
    }
  };

  const toggleStudioStatus = (id) => {
    setStudios((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status:
                s.status === STUDIO_STATUS.ACTIVO
                  ? STUDIO_STATUS.INACTIVO
                  : STUDIO_STATUS.ACTIVO,
            }
          : s
      )
    );
  };

  // === ESTADÍSTICAS GLOBALES ===
  const platformStats = useMemo(() => {
    const active = studios.filter((s) => s.status === STUDIO_STATUS.ACTIVO);
    return {
      totalStudios: studios.length,
      activeStudios: active.length,
      totalStudents: studios.reduce((sum, s) => sum + (s.totalStudents || 0), 0),
      totalRevenue: studios.reduce((sum, s) => sum + (s.monthlyRevenue || 0), 0),
      averageRating:
        active.length > 0
          ? (active.reduce((sum, s) => sum + (s.rating || 0), 0) / active.length).toFixed(1)
          : 0,
    };
  }, [studios]);

  return (
    <StudioContext.Provider
      value={{
        // Data
        studios,
        currentStudio,
        // CRUD
        addStudio,
        updateStudio,
        deleteStudio,
        toggleStudioStatus,
        switchStudio,
        // Stats
        platformStats,
        // Status constants
        STUDIO_STATUS,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const context = useContext(StudioContext);
  if (!context) {
    throw new Error('useStudio debe usarse dentro de un StudioProvider');
  }
  return context;
}
