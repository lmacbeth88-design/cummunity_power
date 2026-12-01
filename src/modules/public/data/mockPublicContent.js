// src/modules/public/data/mockPublicContent.js
// Contenido público de la plataforma: estudios, promos, eventos, carrusel

import { mockStudios, STUDIO_STATUS } from '../../admin/data/mockStudios';

/**
 * Los estudios públicos se derivan del catálogo canónico (admin/data/mockStudios)
 * para que el dashboard público y el panel de gestión nunca se contradigan.
 * Solo se publica lo que está Activo.
 */
export const mockPublicStudios = mockStudios
  .filter((s) => s.status === STUDIO_STATUS.ACTIVO)
  .map((s) => ({
    id: s.id,
    name: s.name,
    city: s.city,
    description: s.description,
    logo: s.logo,
    coverImage: s.coverImage,
    disciplines: s.disciplines,
    rating: s.rating,
    totalStudents: s.totalStudents,
    featured: s.featured,
    hashtag: s.hashtag,
  }));

export const mockPromos = [
  {
    id: 'promo-005',
    studioId: 'studio-001',
    title: 'Pase diario — $100.00',
    description:
      'Pase de un día con 28 días de validez. Tú eliges el horario de tu preferencia. Cancelación hasta 2 horas antes de la clase (de lo contrario se toma como asistencia y se descuenta del paquete). La clase requiere mínimo 2 alumnos; de lo contrario se reagenda. Para tomar clases debes estar al corriente en tus pagos.',
    image: null,
    validUntil: '2026-12-10',
    type: 'promo',
    featured: true,
  },
  {
    id: 'promo-001',
    studioId: 'studio-002',
    title: '¡Primera clase gratis!',
    description: 'Prueba Pole Sport sin compromiso. Solo agenda tu horario y ven.',
    image: null,
    validUntil: '2026-08-31',
    type: 'promo',
    featured: true,
  },
  {
    id: 'promo-002',
    studioId: 'studio-002',
    title: '2x1 en Flexibilidad',
    description: 'Trae a una amiga y ambas entrenan por el precio de una. Todo agosto.',
    image: null,
    validUntil: '2026-08-31',
    type: 'promo',
    featured: true,
  },
  {
    id: 'promo-003',
    studioId: 'studio-002',
    title: '20% OFF en paquete 12 clases',
    description: 'Solo para nuevas alumnas. Válido inscribiéndose antes del 15 de agosto.',
    image: null,
    validUntil: '2026-08-15',
    type: 'promo',
    featured: false,
  },
  {
    id: 'promo-004',
    studioId: 'studio-003',
    title: 'Mes de prueba $49.990',
    description: 'Acceso ilimitado durante 30 días a todas las disciplinas del estudio.',
    image: null,
    validUntil: '2026-09-01',
    type: 'promo',
    featured: true,
  },
];

export const mockEvents = [
  {
    id: 'event-001',
    studioId: 'studio-002',
    title: 'Clase Muestra Aerial Hoop',
    description: 'Abierta al público. Conoce la lira y prueba tu primera inversión. No requiere experiencia.',
    date: '2026-08-15',
    time: '11:00 - 12:30',
    location: 'Community Power Polanco, Sala B',
    type: 'evento',
    featured: true,
    freeEntry: true,
  },
  {
    id: 'event-002',
    studioId: 'studio-002',
    title: 'Workshop Pole Exotic: Floorwork',
    description: 'Taller intensivo de floorwork con la instructora Carolina Paz. Nivel intermedio+.',
    date: '2026-08-22',
    time: '15:00 - 18:00',
    location: 'Community Power Polanco, Sala A',
    type: 'evento',
    featured: true,
    freeEntry: false,
  },
  {
    id: 'event-003',
    studioId: 'studio-002',
    title: 'Open Pole Day',
    description: 'Día de puertas abiertas. Clases gratis para nuevas alumnas.',
    date: '2026-09-01',
    time: '09:00 - 13:00',
    location: 'Community Power Polanco, Sala Principal',
    type: 'evento',
    featured: true,
    freeEntry: true,
  },
  {
    id: 'event-004',
    studioId: 'studio-003',
    title: 'Showcasing Aerial Flow',
    description: 'Presentación anual de nuestras alumnas. Público general invitado.',
    date: '2026-09-15',
    time: '19:00 - 21:00',
    location: 'Teatro Municipal, Coyoacán',
    type: 'evento',
    featured: false,
    freeEntry: false,
  },
];

// Carrusel: imágenes/logos de los estudios socios (fácil de editar)
export const carouselItems = [
  { id: 'studio-001', name: 'AR-T FIT', logo: `${import.meta.env.BASE_URL}assets/images/logo-ar-t-fit.jpg`, tagline: '#VenAVolarConNosotros' },
  { id: 'studio-002', name: 'Community Power Polanco', emoji: '🌟', tagline: 'Pole · Aerial · Flex' },
  { id: 'studio-003', name: 'Aerial Flow Studio', emoji: '🎪', tagline: 'Fluye en el aire' },
  { id: 'studio-004', name: 'FitPole Gym Naucalpan', emoji: '💪', tagline: 'Fitness + Pole' },
];
