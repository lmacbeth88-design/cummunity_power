# SESSION STATE — Community Power (pole-studio-saas)

**Última actualización:** 12 de noviembre de 2026
**Sesión actual:** 12 nov 2026 — integración de AR-T FIT + revisión de estado
**Participantes:** Macbeth (ingeniero) + Buffy (agente)
**Ruta:** `/home/l88macbeth/Documentos/pole-studio-saas`
**Docs superados:** `session_notes.md` (23 sep 2026) y `STATUS - Progreso SkyPole.md` (23 sep 2026) → este archivo es la fuente de verdad

---

## 1. Resumen ejecutivo

Frontend **100% funcional con datos mock**, sin backend. React 19 + Vite 8 + Tailwind v4, 81 módulos, build limpio (~94.6 KB gz JS + 7.9 KB gz CSS).

En esta sesión **AR-T FIT pasó a ser el estudio principal de la plataforma** (studio-001), con los datos reales que entregó el cliente y **sin fotos ni datos demo**. El resto de la plataforma (3 estudios demo +esas, clases, pagos, membresías, chat, comunidad, tienda) sigue en modo demo para que el cliente lo use como material de marketing.

**Pendiente de la sesión anterior:** las **fotos de AR-T FIT quedan fuera a propósito** — se integran al final, cuando el cliente cierre la entrega de material.

**Bloqueante externo:** no hay cuentas de Supabase / Vercel / Namecheap ni repositorio remoto.

---

## 2. Stack

| Capa | Tecnología | Versión |
|------|-----------|---------|
| Framework | React (JSX, sin TS) | ^19.2.8 |
| Bundler | Vite | ^8.2.0 |
| Estilos | Tailwind CSS v4 (`@tailwindcss/vite`) | ^4.3.3 |
| Lint | Oxlint | ^1.75.0 |
| Datos | Mocks en JS con CRUD en `useState` local | — |
| Backend (futuro) | Supabase (DB + Auth + Storage + Realtime), Vercel, Namecheap | — |

Comandos: `npm run dev` · `npm run build` · `npm run preview` · `npm run lint`

---

## 3. Estructura actual

```
pole-studio-saas/
├── assets/                     ← SVGs de disciplinas + portada (FUERA de public/, ver §7 H3)
├── imagenes estudio/           ← FOTOS REALES de AR-T FIT (11 nov 2026, NO integradas aún)
│   ├── logo ar-t fit.jpg
│   └── clases.jpg
├── infotmacion estudio real.md ← Datos crudos de AR-T FIT (11 nov 2026)
├── public/                     ← favicon.svg + icons.svg (servidos por Vite)
├── src/
│   ├── assets/icons/catalog.js ← catálogo de rutas de iconos
│   ├── components/
│   │   ├── ui/                 ← UI Kit (12 componentes)
│   │   ├── CustomIcon.jsx      ← ⚠️ no usado por ningún componente
│   │   ├── Layout.jsx          ← nav adaptativa por rol
│   │   ├── LoginScreen.jsx
│   │   └── StudioSelector.jsx
│   ├── context/                ← AuthContext, DataContext, StudioContext
│   ├── modules/                ← 9 módulos de negocio
│   ├── App.jsx                 ← router público / autenticado / por rol
│   ├── index.css               ← tokens glassmorphism
│   └── main.jsx
└── dist/                       ← build 12 nov 2026
```

---

## 4. Módulos

| Módulo | Vista | Estado |
|--------|-------|--------|
| Dashboard público | `modules/public/PublicDashboard.jsx` | ✅ Completo — consume estudios del catálogo canónico |
| Panel Admin General | `modules/dashboard/DashboardView.jsx` | ✅ Completo |
| Panel Instructora | `modules/dashboard/InstructorDashboard.jsx` | ✅ Completo |
| Panel Alumna | `modules/dashboard/AlumnaDashboard.jsx` | ✅ Completo |
| Gestión de Estudios | `modules/admin/StudiosView.jsx` | ✅ CRUD + filtros + detalle + badge real/demo |
| Alumnas / Instructoras | `modules/clients/` | ✅ CRUD + foto desde dispositivo |
| Clases y Horarios | `modules/schedule/` | ✅ Grilla semanal + cupos + CRUD |
| Pagos | `modules/billing/` | ✅ CRUD + métricas |
| Paquetes y Membresías | `modules/memberships/` | ✅ CRUD (planes en estado local del componente) |
| Tienda Virtual | `modules/store/` | ✅ 10 productos + carrito + filtros |
| Tablón Comunidad | `modules/community/` | ✅ Posts + likes + comentarios (admins borran) |
| Mensajería | `modules/messaging/` | ✅ Chat mock funcional |
| Auth | `context/AuthContext.jsx` | ✅ 9 usuarios, 4 roles, login por ID/email + PIN |

---

## 5. AR-T FIT (estudio real, studio-001)

**Reemplaza** al demo "Community Power CDMX Centro". Ficha en `src/modules/admin/data/mockStudios.js`.

### Datos reales cargados
| Campo | Valor |
|-------|-------|
| Nombre | AR-T FIT |
| Descripción | Pole dance, yoga, gimnasia, twerk, belly dance y danzas polinesias |
| Disciplinas | Pole Dance, Yoga, Gimnasia, Stretching, Twerk, Belly Dance, Danzas Polinesias |
| Teléfono / WhatsApp | 55 2572 5138 |
| Email | robertohdzprz@gmail.com |
| Hashtag | #VenAVolarConNosotros |
| Estado | Activo · Destacado · `isDemo: false` (badge "Datos reales") |

### Promo real creado (dashboard público)
`promo-005` — **Pase diario — $100.00**: 28 días de validez, el alumno elige horario, cancelación con 2 h de anticipación (si no, se descuenta del paquete), mínimo 2 alumnos por clase (si no, se reagenda) y pagos al corriente. Válido hasta 2026-12-10.

### Campos en `null` — esperando datos reales del cliente
`city` · `address` · `schedule` · `responsibleName` · `responsibleEmail` · `logo` · `coverImage` · `rating` · `totalStudents` · `totalInstructors` · `monthlyRevenue` · `joinDate`

La UI tolera los vacíos: muestra "Ubicación por definir", "Sin responsable registrado", "Datos pendientes de carga por el estudio" y oculta rating/afluencia en vez de mostrar ceros falsos.

### Fotos — NO integradas (pendiente, se hacen al final)
`imagenes estudio/logo ar-t fit.jpg` → campo `logo` · `imagenes estudio/clases.jpg` → `coverImage`.
La UI ya las soporta: `StudioForm` sube el logo desde el dispositivo y `StudioCard`/`StudioDetail`/`StudioCarousel` renderizan `studio.logo` si existe.

---

## 6. Cambios de esta sesión (12 nov 2026)

| # | Cambio | Archivo |
|---|--------|---------|
| 1 | Ficha de studio-001 reemplazada por AR-T FIT (datos reales + nulls) | `modules/admin/data/mockStudios.js` |
| 2 | Descripciones e indicador `isDemo` en los 4 estudios | `modules/admin/data/mockStudios.js` |
| 3 | Disciplinas reales agregadas al selector (Pole Dance, Gimnasia, Stretching, Twerk, Belly Dance, Danzas Polinesias) | `modules/admin/data/mockStudios.js` |
| 4 | `mockPublicStudios` ahora se **deriva** de `mockStudios` (fuente única) y solo publica estudios Activos | `modules/public/data/mockPublicContent.js` |
| 5 | Promo real del pase diario + promos/eventos demo migrados a studio-002 | `modules/public/data/mockPublicContent.js` |
| 6 | Carrusel con AR-T FIT y #VenAVolarConNosotros | `modules/public/data/mockPublicContent.js` |
| 7 | Demo operativo (alumnas, instructoras, clases, pagos, membresías, chat, anuncios) movido de studio-001 → studio-002 | 7 archivos `modules/*/data/mock*.js` |
| 8 | Cuentas demo `instructor-001/002` y `alumna-001/002` reasignadas a studio-002 | `context/AuthContext.jsx` |
| 9 | `admin-001` (Andrea Molina) queda en studio-001 como cuenta demo de AR-T FIT | `context/AuthContext.jsx` |
| 10 | UI null-safe: búsqueda, tarjetas, detalle y card público | `admin/StudiosView.jsx`, `admin/components/StudioDetail.jsx`, `public/components/StudioCard.jsx` |
| 11 | "Alcaldía / Ciudad" pasa a **opcional** para poder guardar fichas parciales | `admin/components/StudioForm.jsx` |

**Distribución final de datos demo:** studio-002 (Polanco) concentra todo el demo operativo; studio-003 y studio-004 quedan como estudios demo sin operación; AR-T FIT queda limpio para datos reales.

---

## 7. Hallazgos pendientes (de la revisión del 12 nov)

| # | Hallazgo | Ubicación | Estado |
|---|----------|-----------|--------|
| H1 | Fotos de AR-T FIT sin integrar | `imagenes estudio/` | 🔲 **A propósito — se hacen al final** |
| H2 | Datos demo contradictorios (Chile vs CDMX, SkyPole vs Community Power) | `mockPublicContent.js` | ✅ Resuelto — fuente única |
| H3 | Rutas de iconos rotas: `catalog.js` apunta a `/assets/icons/...` pero los SVG están en `<root>/assets/`, fuera de `public/` | `src/assets/icons/catalog.js` | 🔲 Abierto (hoy `CustomIcon` no se usa, no rompe la UI) |
| H4 | Assets de plantilla sin usar: `react.svg`, `vite.svg`, `hero.png` | `src/assets/` | 🔲 Abierto |
| H5 | 20 warnings de oxlint (imports/vars sin usar) | varias | 🔲 Abierto |
| H6 | CRUD de planes en estado local de `MembershipsView`, no en `DataContext` | `modules/memberships/MembershipsView.jsx` | 🔲 Abierto |
| H7 | `README.md` sigue siendo la plantilla de Vite | raíz | 🔲 Abierto |
| H8 | Sin control de versiones: no hay repo git | raíz | 🔲 Abierto |
| H9 | `CDMX_ALCALDIAS` como única lista de ubicaciones — si AR-T FIT está fuera de CDMX habrá que extenderla | `mockStudios.js` | 🔲 Abierto |

---

## 8. Roles y credenciales demo

| Rol | ID | PIN | Alcance |
|-----|----|-----|---------|
| Admin General | `admin-general-001` | `0000` | Plataforma completa + estudios + métricas |
| Admin Estudio | `admin-001` | `1234` | studio-001 (AR-T FIT) |
| Admin Estudio | `admin-002` | `5678` | studio-002 (Polanco) |
| Instructora | `instructor-001` / `-002` / `-003` | `1111` / `2222` / `3333` | studio-002 / studio-002 / studio-003 |
| Alumna | `alumna-001` / `-002` / `-003` | `4444` / `5555` / `6666` | studio-002 / studio-002 / studio-003 |

Login acepta **ID o email** + PIN. La pantalla de login muestra las credenciales demo.

---

## 9. Estado verificado hoy

| Verificación | Resultado |
|--------------|-----------|
| `npm run build` | ✅ 81 módulos · `index-Bak8OwlZ.js` (365.47 kB / 94.65 kB gz) · `index-Dq_tW41W.css` (44.38 kB / 7.90 kB gz) · ~0.9 s |
| `npm run lint` | ⚠️ 20 warnings, 0 errores (ninguno nuevo de esta sesión) |
| Render SSR de PublicDashboard, StudiosView y StudioDetail (AR-T FIT) | ✅ Sin excepciones con los campos en null |
| Dev server | ✅ HTTP 200 |
| Tests | ❌ No hay suite de tests configurada |

---

## 10. Reglas de oro (vigentes)

1. **No hardcodear assets** — todo pasa por `src/assets/icons/catalog.js` o `CustomIcon`
2. **Separar UI de lógica de negocio** — componentes en `components/`, datos en `data/`, estado global en `context/`
3. **Móvil primero** — responsive obligatorio
4. Glassmorphism con tokens CSS (`--glass-layer-1..3`) y clases `.glass-base/.glass-elevated/.glass-accent/.glass-neon/.glass-hover`
5. **Fuente única de estudios** — `modules/admin/data/mockStudios.js`; el dashboard público se deriva de ahí, nunca se duplica

---

## 11. Pendientes priorizados

### P0 — siguiente paso natural
1. **Fotos de AR-T FIT** (logo + portada) — el siguiente bloque de trabajo cuando el cliente cierre la entrega
2. **Datos reales pendientes de AR-T FIT**: ubicación, dirección, horario, responsable, métricas reales y equipo docente
3. **CRUD de planes → `DataContext`** (H6) y **limpieza de lint** (H5) + assets de plantilla (H4)
4. **Mover `assets/` a `public/assets/`** y corregir `catalog.js` (H3)
5. **Inicializar git** con commit inicial (H8) + README del proyecto (H7)

### P1 — requiere cliente
6. Cuentas Supabase + Vercel + Namecheap, repo en GitHub
7. Definir Auth: email+password vs magic link
8. Fotos reales de los 10 productos de la tienda
9. Migración de imágenes del dispositivo a Supabase Storage

### P2 — plan de migración backend (cuando se desbloquee)
`Supabase schema + RLS` → `Auth con roles custom` → `src/lib/supabase.js` + `.env.local` → `src/services/*.js` → `DataContext` → hooks → `Storage` → `Realtime` (mensajería) → `deploy Vercel + DNS`

---

## 12. Paleta

| Uso | Color |
|-----|-------|
| Fondo principal | `#12111D` |
| Superficie / cards | `#1D1B2A` |
| Header / nav | `#1E1D2B` |
| Texto primario | `#F5F5F7` |
| Texto secundario | `#A1A1AA` |
| Acento principal | `#A855F7` |
| Neón rosa | `#FF2A85` |
| Éxito / advertencia / info | emerald-400 / amber-400 / sky-400 |

---

## 13. Documentos del proyecto

| Archivo | Estado |
|---------|--------|
| `SESSION_STATE.md` | ✅ **Actual — este documento** |
| `session_notes.md` | Histórico (23 sep 2026) |
| `STATUS - Progreso SkyPole.md` | Obsoleto — supplantado por este |
| `README.md` | Plantilla de Vite — reemplazar por README del proyecto |
| `infotmacion estudio real.md` | Datos crudos de AR-T FIT (ya aplicados en la app) |
| `Guía de Edición - Community Power.md` | ⚠️ no existe en la carpeta (lo referencia el STATUS) |
| `lista de cambios skypole.md` | ⚠️ no existe en la carpeta (lo referencia el STATUS) |
