# Visión Express — Pole Studio SaaS

Plataforma SaaS multi-tenant para gestión de estudios de pole dance, artes aéreas, yoga y gimnasios. Frontend 100% funcional con datos mock. Backend (Supabase + Vercel + Namecheap) pendiente de cuentas del cliente.

---

## 📋 Resumen

Sistema de asistencia por PIN y reconocimiento facial (deshabilitado por defecto), con panel RH, horarios configurables y auditoría inmutable. Diseñado para estudios de fitness y artes escénicas.

**Nombre de la plataforma:** Community Power  
**Estudio principal:** AR-T FIT (studio-001, datos reales del cliente)  
**Versión:** 0.7.0

---

## 🛠 Stack Tecnológico

| Capa | Tecnología | Versión |
|------|-----------|---------|
| Framework | React (JSX, sin TypeScript) | ^19.2.8 |
| Bundler | Vite | ^8.2.0 |
| Estilos | Tailwind CSS v4 | ^4.3.3 |
| Lint | Oxlint | ^1.75.0 |
| Datos | Mocks en JS con CRUD en `useState` local | — |
| Backend (futuro) | Supabase (DB + Auth + Storage + Realtime) | — |
| Hosting (futuro) | Vercel | — |
| Dominio (futuro) | Namecheap | — |

---

## 📁 Estructura del Proyecto

```
pole-studio-saas/
├── public/                      → Archivos estáticos servidos por Vite
│   ├── favicon.svg
│   ├── icons.svg
│   └── assets/                  → Imágenes, iconos y SVGs
│       ├── icons/disciplines/
│       ├── images/
│       └── react.svg, vite.svg
├── src/
│   ├── components/
│   │   ├── ui/                  ← UI Kit (12 componentes)
│   │   ├── CustomIcon.jsx
│   │   ├── Layout.jsx
│   │   ├── LoginScreen.jsx
│   │   └── StudioSelector.jsx
│   ├── context/
│   │   ├── AuthContext.jsx      ← 9 usuarios, 4 roles, login por ID/email + PIN
│   │   ├── DataContext.jsx      ← CRUD reactivo global (clientes, instructores, clases, pagos, planes, membresías)
│   │   └── StudioContext.jsx    ← Multi-tenant + CRUD estudios
│   ├── modules/
│   │   ├── admin/               ← Gestión de estudios (Admin General)
│   │   ├── billing/             ← Pagos (CRUD + métricas)
│   │   ├── clients/             ← Alumnas + Instructores (CRUD + fotos)
│   │   ├── community/           ← Tablón de anuncios (posts + comentarios + likes)
│   │   ├── dashboard/           ← 3 dashboards por rol (Admin, Instructor, Alumna)
│   │   ├── memberships/         ← Planes + Membresías (CRUD completo)
│   │   ├── messaging/           ← Chat tipo WhatsApp (mock funcional)
│   │   ├── public/              ← Dashboard público (carrusel, estudios, promos, tienda)
│   │   ├── schedule/            ← Horarios y reservas (grilla semanal + cupos)
│   │   └── store/               ← Tienda virtual + carrito + filtros
│   ├── App.jsx                  ← Router público / autenticado / por rol
│   ├── index.css                ← Tokens glassmorphism
│   └── main.jsx
├── assets/                      → SVGs de disciplinas + portada (fuera de public/)
├── imagenes estudio/            → Fotos reales de AR-T FIT (logo + clases)
├── dist/                        → Build de producción
├── index.html
├── vite.config.js
├── package.json
├── package-lock.json
├── SESSION_STATE.md             ← Estado de sesión actual
├── STATUS - Progreso SkyPole.md ← Historial del proyecto
├── session_notes.md             ← Notas históricas (23 sep 2026)
└── infotmacion estudio real.md  ← Datos crudos de AR-T FIT
```

---

## 🚀 Instalación y Ejecución

### Requisitos
- Node.js 18 o superior
- npm

### Comandos

```bash
# Clonar o entrar al directorio
cd pole-studio-saas

# Instalar dependencias
npm install

# Servidor de desarrollo (con hot reload)
npm run dev

# Build de producción
npm run build

# Preview del build de producción
npm run preview

# Lint (oxlint)
npm run lint
```

### URLs de desarrollo
- Servidor: `http://localhost:5173` (puerto por defecto de Vite)

---

## 🔐 Roles y Credenciales Demo

| Rol | ID | PIN | Alcance |
|-----|----|-----|---------|
| Admin General | `admin-general-001` | `0000` | Plataforma completa + estudios + métricas globales |
| Admin Estudio | `admin-001` | `1234` | studio-001 (AR-T FIT) |
| Admin Estudio | `admin-002` | `5678` | studio-002 (Polanco) |
| Instructora | `instructor-001` | `1111` | studio-002 |
| Instructora | `instructor-002` | `2222` | studio-002 |
| Instructora | `instructor-003` | `3333` | studio-003 |
| Alumna | `alumna-001` | `4444` | studio-002 |
| Alumna | `alumna-002` | `5555` | studio-002 |
| Alumna | `alumna-003` | `6666` | studio-003 |

El login acepta **ID o email** + PIN. La pantalla de login muestra las credenciales demo.

---

## 📦 Módulos Implementados

| Módulo | Vista | Estado |
|--------|-------|--------|
| Dashboard público | `PublicDashboard` | ✅ Completo |
| Panel Admin General | `DashboardView` | ✅ Completo |
| Panel Instructora | `InstructorDashboard` | ✅ Completo |
| Panel Alumna | `AlumnaDashboard` | ✅ Completo |
| Gestión de Estudios | `StudiosView` | ✅ CRUD + filtros + detalle |
| Alumnas / Instructores | `clients/` | ✅ CRUD + foto desde dispositivo |
| Clases y Horarios | `schedule/` | ✅ Grilla semanal + cupos + CRUD |
| Pagos | `billing/` | ✅ CRUD + métricas |
| Paquetes y Membresías | `memberships/` | ✅ CRUD completo |
| Tienda Virtual | `store/` | ✅ 10 productos + carrito + filtros |
| Tablón Comunidad | `community/` | ✅ Posts + likes + comentarios |
| Mensajería | `messaging/` | ✅ Chat mock funcional |
| Auth | `AuthContext` | ✅ 9 usuarios, 4 roles |

---

## 🎨 Paleta de Colores

| Uso | Color |
|-----|-------|
| Fondo principal | `#12111D` |
| Superficie / cards | `#1D1B2A` |
| Header / nav | `#1E1D2B` |
| Texto primario | `#F5F5F7` |
| Texto secundario | `#A1A1AA` |
| Acento principal | `#A855F7` (purple) |
| Neón rosa | `#FF2A85` |
| Éxito | emerald-400 |
| Advertencia | amber-400 |
| Info | sky-400 |

---

## 📊 Estado del Proyecto

| Verificación | Resultado |
|--------------|-----------|
| `npm run build` | ✅ 81 módulos · ~94.6 KB gz JS + ~7.9 KB gz CSS |
| `npm run lint` | ⚠️ 5 warnings (solo `only-export-components`, arquitectónicos) |
| Build limpio | ✅ Sin errores |
| Responsive | ✅ Móvil, tablet, desktop |
| Tests | ❌ No hay suite de tests configurada |

---

## ⏳ Pendientes Conocidos

| # | Hallazgo | Prioridad |
|---|----------|-----------|
| H1 | Fotos de AR-T FIT sin integrar (logo + portada en `imagenes estudio/`) | P0 — espera entrega del cliente |
| H7 | README del proyecto | ✅ Completado (este archivo) |
| H8 | No hay repo git remoto | P1 |
| H9 | `CDMX_ALCALDIAS` como única lista de ubicaciones | P1 |

### Bloqueante externo
No hay cuentas de Supabase / Vercel / Namecheap ni repositorio remoto. El backend está listo para migrar pero esperando cuentas del cliente.

---

## 🔄 Plan de Migración Backend (cuando se desbloquee)

1. Crear proyecto Supabase + esquema SQL (tablas + RLS)
2. Configurar Auth con roles custom
3. Crear `src/lib/supabase.js` + `.env.local`
4. Crear servicios por módulo (`src/services/*.js`)
5. Reemplazar DataContext por hooks → Supabase
6. Migrar imágenes a Supabase Storage
7. Activar Realtime para mensajería
8. Deploy a Vercel + DNS Namecheap

---

## 📄 Documentos del Proyecto

| Archivo | Estado |
|---------|--------|
| `SESSION_STATE.md` | ✅ Fuente de verdad — estado actual |
| `STATUS - Progreso SkyPole.md` | Obsoleto — supplantado por SESSION_STATE.md |
| `session_notes.md` | Histórico (23 sep 2026) |
| `infotmacion estudio real.md` | Datos crudos de AR-T FIT |
| `README.md` | ✅ Este archivo — actualizado |

---

## 📜 Reglas de Oro

1. **No hardcodear assets** — todo pasa por `src/assets/icons/catalog.js` o `<CustomIcon />`
2. **Separar UI de lógica de negocio** — componentes en `components/`, datos en `data/`, estado global en `context/`
3. **Móvil primero** — responsive obligatorio
4. Glassmorphism con tokens CSS (`--glass-layer-1..3`) y clases `.glass-base/.glass-elevated/.glass-accent/.glass-neon/.glass-hover`
5. **Fuente única de estudios** — `modules/admin/data/mockStudios.js`; el dashboard público se deriva de ahí, nunca se duplica
6. **Datos inmutables** — los eventos son inmutables; las correcciones son eventos nuevos con autor y motivo
7. **Aislamiento de red** — el quiosco solo acepta conexiones de `localhost`; el panel nunca se expone a internet