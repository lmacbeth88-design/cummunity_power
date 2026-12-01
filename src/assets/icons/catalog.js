// src/assets/icons/catalog.js
// Catálogo centralizado de assets - NO hardcodear rutas en componentes.
// Siempre importar desde aquí o usar <CustomIcon name="..." />

// === DISCIPLINAS ===
export const DISCIPLINE_ICONS = {
  POLE_SPORT: '/assets/icons/disciplines/pole-sport.svg',
  POLE_EXOTIC: '/assets/icons/disciplines/pole-exotic.svg',
  AERIAL_HOOP: '/assets/icons/disciplines/aerial-hoop.svg',
  FLEXIBILITY: '/assets/icons/disciplines/flexibility.svg',
};

// === ESTADOS Y NIVELES ===
export const STATUS_ICONS = {
  LEVEL_BASIC: '/assets/icons/status/level-basic.svg',
  LEVEL_INTER: '/assets/icons/status/level-inter.svg',
  LEVEL_ADVANCED: '/assets/icons/status/level-advanced.svg',
  LEVEL_OPEN: '/assets/icons/status/level-open.svg',
  PASS_ACTIVE: '/assets/icons/status/pass-active.svg',
  PASS_WARNING: '/assets/icons/status/pass-warning.svg',
  PASS_EXPIRED: '/assets/icons/status/pass-expired.svg',
  CREDIT_TOKEN: '/assets/icons/status/credit-token.svg',
};

// === UI / NAVEGACIÓN ===
export const UI_ICONS = {
  CHECK_IN: '/assets/icons/ui/check-in.svg',
  WAITLIST: '/assets/icons/ui/waitlist.svg',
  CAPACITY: '/assets/icons/ui/capacity.svg',
  INSTRUCTOR: '/assets/icons/ui/instructor.svg',
  PAYMENT_CASH: '/assets/icons/ui/payment-cash.svg',
  PAYMENT_CARD: '/assets/icons/ui/payment-card.svg',
  PAYMENT_TRANSFER: '/assets/icons/ui/payment-transfer.svg',
};

// Mapa plano para acceso por nombre (usado por <CustomIcon />)
export const ICON_MAP = {
  ...Object.fromEntries(
    Object.entries(DISCIPLINE_ICONS).map(([key, val]) => [key.toLowerCase().replace(/_/g, '-'), val])
  ),
  ...Object.fromEntries(
    Object.entries(STATUS_ICONS).map(([key, val]) => [key.toLowerCase().replace(/_/g, '-'), val])
  ),
  ...Object.fromEntries(
    Object.entries(UI_ICONS).map(([key, val]) => [key.toLowerCase().replace(/_/g, '-'), val])
  ),
};
