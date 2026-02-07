# Velion Agency

Sistema web completo con autenticación, roles y panel de administración.

## Stack Tecnológico

- **Framework:** Next.js 14+ (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Base de datos:** Supabase (PostgreSQL)
- **Autenticación:** Supabase Auth
- **Internacionalización:** next-intl (español/inglés)

## Inicio Rápido

### 1. Instalación

```bash
npm install
```

### 2. Configuración

Copia las variables de entorno:
```bash
cp .env.example .env.local
```

Las variables ya están configuradas en `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

### 3. Configurar Base de Datos

Sigue la guía: [docs/SUPABASE-SETUP.md](./docs/SUPABASE-SETUP.md)

### 4. Ejecutar el servidor

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## Estructura del Proyecto

```
velion-agency/
├── docs/                    # Documentación completa
│   ├── README.md           # Índice de documentación
│   ├── SUPABASE-SETUP.md   # Setup de Supabase
│   └── ADMIN-SETUP.md      # Setup de roles y admin
├── database/               # Schemas SQL
│   ├── supabase-schema.sql
│   └── supabase-schema-roles.sql
├── scripts/                # Scripts de utilidad
├── src/
│   ├── app/               # Rutas y páginas (App Router)
│   ├── components/        # Componentes reutilizables
│   ├── lib/              # Utilidades y configuración
│   └── types/            # Definiciones de TypeScript
└── public/               # Archivos estáticos
```

## Documentación

Toda la documentación está en la carpeta `/docs`:

- **[Configuración de Supabase](./docs/SUPABASE-SETUP.md)** - Setup completo de autenticación
- **[Sistema de Roles](./docs/ADMIN-SETUP.md)** - Configuración de admin y permisos
- **[Stack Tecnológico](./docs/stack.md)** - Detalles del stack
- **[Estructura](./docs/estructura.md)** - Arquitectura del proyecto

## Rutas Principales

### Públicas
- `/` - Home page
- `/[locale]/auth/login` - Inicio de sesión
- `/[locale]/auth/register` - Registro

### Protegidas (requieren autenticación)
- `/[locale]/dashboard` - Dashboard del usuario
- `/[locale]/profile` - Perfil del usuario

### Admin (requieren rol de admin)
- `/[locale]/admin` - Panel de administración
- `/[locale]/admin/users` - Gestión de usuarios

## Base de Datos

Los schemas SQL están en `/database`:

1. `supabase-schema.sql` - Schema principal (profiles, RLS, triggers)
2. `supabase-schema-roles.sql` - Sistema de roles (user/admin)

## Scripts

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build de producción
- `npm run start` - Servidor de producción
- `npm run lint` - Linter

## Características

- Autenticación completa (email/password, OAuth con Google)
- Sistema de roles (user, admin)
- Panel de administración
- Gestión de usuarios
- Perfiles de usuario
- Internacionalización (ES/EN)
- Protección de rutas con middleware
- Row Level Security (RLS)

## Soporte

Para más información, revisa la [documentación completa](./docs/README.md).
