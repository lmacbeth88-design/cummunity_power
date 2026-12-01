# Community Power — Estado del Proyecto
**Última actualización:** 23 de septiembre de 2026

---

## Resumen Ejecutivo
Plataforma SaaS multi-tenant para gestión de estudios de pole dance, artes aéreas y gimnasios. Frontend 100% funcional con datos mock. Pendiente: integración backend (Supabase + Vercel + Namecheap) — esperando cuentas del cliente.

---

## Stack Actual (Frontend)
| Capa | Tecnología |
|------|-----------|
| Framework | React 19 (JSX) |
| Bundler | Vite 8 |
| Estilos | Tailwind CSS v4 (@tailwindcss/vite) |
| Datos | Mocks en JS (CRUD funcional en estado local) |

## Stack Futuro (Backend — aprobado, pendiente ejecución)
| Capa | Tecnología |
|------|-----------|
| Base de datos + Auth + Storage + Realtime | Supabase |
| Hosting frontend | Vercel |
| Dominio | Namecheap |
| Mensajería futura | Supabase Realtime → luego WhatsApp API |

---

## Nombre de la plataforma
**Community Power**

---

## Sistema de Roles y Permisos

| Rol | ID Demo | PIN | Acceso |
|-----|---------|-----|--------|
| Admin General | `admin-general-001` | `0000` | Todo: plataforma, estudios, métricas globales |
| Admin Estudio | `admin-001` | `1234` | Su estudio: CRUD completo, publicar promos |
| Admin Estudio | `admin-002` | `5678` | Su estudio (studio-002) |
| Instructora | `instructor-001` | `1111` | Su panel, horarios, mensajes |
| Instructora | `instructor-002` | `2222` | Su panel (studio-001) |
| Instructora | `instructor-003` | `3333` | Su panel (studio-002) |
| Alumna | `alumna-001` | `4444` | Su panel, horarios, mensajes, comunidad |
| Alumna | `alumna-002` | `5555` | Su panel (studio-001) |
| Alumna | `alumna-003` | `6666` | Su panel (studio-002) |

---

## Fases Completadas ✅

| Fase | Descripción |
|------|-------------|
| 1 | Inicialización y Assets Base |
| 2 | UI Kit (10 componentes reutilizables) |
| 3.1 | Módulo Alumnas (CRUD + filtros + responsive) |
| 3.2 | Módulo Instructores (CRUD + disciplinas + horarios) |
| 3.3 | Módulo Pagos (CRUD + métricas + métodos) |
| 3.4 | Módulo Horarios y Reservas (grilla semanal + cupos + CRUD) |
| 3.5 | Módulo Paquetes y Membresías (catálogo + asignadas + CRUD) |
| A | Renombre a Community Power + Multi-rol + Router público/privado |
| B | Dashboard Público (carrusel, estudios, promos, eventos, tienda) |
| C | Rediseño Dashboard Admin (búsqueda alumnas, comparativos trimestrales, horarios) |
| D | Dashboards Instructor y Alumna (paneles personalizados por rol) |
| E | Mensajería en tiempo real (chat tipo WhatsApp, mock funcional) |
| — | Tienda Virtual (10 productos, carrito, filtros, categorías) |
| — | Tablón de Anuncios / Comunidad (feed, likes, comentarios, publicar) |
| — | Módulo Admin General: Gestión de Estudios (CRUD con logo) |

## Ajustes de Usabilidad Completados ✅
- [x] Todos los usuarios pueden publicar en el tablón (no solo admins)
- [x] Admins pueden eliminar comentarios de otros
- [x] Selector de imagen del dispositivo en formulario de Alumna
- [x] Selector de imagen del dispositivo en formulario de Instructora
- [x] Selector de logotipo del dispositivo en formulario de Estudio
- [x] Logotipo se muestra en carrusel, cards y sidebar del dashboard público
- [x] CRUD completo en Paquetes (catálogo de planes): agregar, editar, eliminar
- [x] CRUD completo en Membresías asignadas: asignar, editar, eliminar
- [x] Sistema de comentarios en el tablón con eliminación por admins

---

## Estructura del Proyecto
```
pole-studio-saas/
├── assets/icons/disciplines/
├── src/
│   ├── assets/icons/catalog.js
│   ├── components/
│   │   ├── ui/                  ← UI Kit (10 componentes)
│   │   ├── CustomIcon.jsx
│   │   ├── Layout.jsx          ← Adaptativo por rol
│   │   ├── LoginScreen.jsx     ← Multi-rol
│   │   └── StudioSelector.jsx
│   ├── context/
│   │   ├── AuthContext.jsx      ← 9 usuarios, 4 roles, permisos
│   │   ├── DataContext.jsx      ← CRUD reactivo global
│   │   └── StudioContext.jsx    ← Multi-tenant + CRUD estudios
│   ├── modules/
│   │   ├── admin/               ← Gestión estudios (Admin General)
│   │   ├── billing/             ← Pagos (CRUD + métricas)
│   │   ├── clients/             ← Alumnas + Instructores (CRUD + fotos)
│   │   ├── community/           ← Tablón (posts + comentarios + likes)
│   │   ├── dashboard/           ← 3 dashboards por rol
│   │   ├── memberships/         ← Planes + Membresías (CRUD completo)
│   │   ├── messaging/           ← Chat en tiempo real
│   │   ├── public/              ← Dashboard público + datos
│   │   ├── schedule/            ← Horarios y reservas (CRUD)
│   │   └── store/               ← Tienda virtual + carrito
│   ├── App.jsx                  ← Router público/privado/rol
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## Próximo Paso: Backend (bloqueado — esperando cuentas del cliente)

### Requiere del cliente:
1. Crear cuenta Supabase (supabase.com)
2. Crear cuenta Vercel (vercel.com)
3. Confirmar dominio en Namecheap
4. Definir: Auth email+password vs magic link
5. Subir repo a GitHub/GitLab

### Estado actual del login (23 sep 2026)
El flujo de login está completo y verificado:
- **PublicDashboard**: 5 botones de login distribuidos (sidebar, header, CTA, footer móvil) → todos con `onClick={onLogin}`
- **AppRouter**: gestiona `isAuthenticated` + `showLogin`, renderiza LoginScreen cuando `showLogin=true`, pasa `onBack` para volver
- **LoginScreen**: form funcional con validación, loading, manejo de errores, muestra credenciales demo
- **AuthProvider**: auth por ID o email + PIN, 9 usuarios con roles y permisos

Si el login no responde en pantalla, causas posibles:
1. Caché del navegador sirviendo build antiguo
2. Dev server con HMR desactualizado
3. Build no reconstruido después de cambios

Solución: `npm run build && npm run preview` o `npm run dev` limpio.

### Plan de migración (cuando se desbloquee):
| Paso | Acción |
|------|--------|
| 1 | Crear proyecto Supabase + esquema SQL (tablas + RLS) |
| 2 | Configurar Auth con roles custom |
| 3 | Crear `src/lib/supabase.js` + `.env.local` |
| 4 | Crear servicios por módulo (`src/services/*.js`) |
| 5 | Reemplazar DataContext por hooks → Supabase |
| 6 | Migrar imágenes a Supabase Storage |
| 7 | Activar Realtime para mensajería |
| 8 | Deploy a Vercel + DNS Namecheap |

### Arquitectura propuesta:
- Servicios encapsulados (fácil swap de backend)
- Row Level Security multi-tenant (seguridad en la DB)
- Hooks custom por módulo
- Variables de entorno para keys
- Zero cambios en la UI

---

## Paleta de Colores
| Uso | Color |
|-----|-------|
| Fondo principal | `#12111D` |
| Superficie/cards | `#1D1B2A` |
| Header/nav | `#1E1D2B` |
| Texto primario | `#F5F5F7` |
| Texto secundario | `#A1A1AA` |
| Acento principal | `#A855F7` (purple) |
| Neón rosa | `#FF2A85` |
| Éxito | emerald-400 |
| Advertencia | amber-400 |
| Info | sky-400 |

---

## Comandos
```bash
cd pole-studio-saas
npm run dev      # desarrollo
npm run build    # producción
npm run preview  # preview del build
```

---

## Documentos de Referencia
- `Guía de Edición - Community Power.md` — Instrucciones para editar contenido por rol
- `session_notes.md` — Notas de sesiones anteriores
- `lista de cambios skypole.md` — Requerimientos del cliente

---

## Notas
- Build compila sin errores (última verificación: 23 sep 2026)
- Build final generado: dist/ con index.html + assets/index-D3IcyLi0.js (94KB gzipped) + assets/index-BGE3iI0G.css (7.9KB gzipped) + favicon.svg + icons.svg
- Totalmente responsive (móvil, tablet, desktop)
- 81 módulos en el build
- ~94 KB gzipped JS + ~8 KB CSS
- Login funcional verificado: flujo completo auditado (PublicDashboard → AppRouter → LoginScreen → AuthProvider → mockUsers)
- Glassmorfismo completo: 7 variantes, backdrop-filter, blur, CSS vars
- Corrección aplicada: Input.jsx — `pointer-events-none` agregado al div glow para habilitar escritura en inputs de login
