# Configuración de Supabase - Velion Agency

## Lo que ya está hecho

- Dependencias instaladas (`@supabase/supabase-js`, `@supabase/ssr`)
- Variables de entorno configuradas (`.env.local`)
- Clientes de Supabase creados (client, server, middleware)
- Middleware de autenticación integrado con next-intl
- Páginas de auth creadas (`/auth/login`, `/auth/register`)
- Dashboard y perfil implementados
- Server Actions para auth
- Componentes de formularios (LoginForm, RegisterForm)
- Componente Input creado

---

## Pasos Pendientes (en Supabase Dashboard)

### 1. Ejecutar el Schema SQL

1. Ve a [Supabase Dashboard](https://app.supabase.com)
2. Selecciona tu proyecto `nywkxzlsgynnlcvgxhii`
3. En el sidebar izquierdo → **SQL Editor**
4. Click en **New Query**
5. Copia todo el contenido de `database/supabase-schema.sql`
6. Pégalo en el editor y haz click en **Run** (o presiona Cmd+Enter)

**Esto creará:**
- Tabla `profiles` con campos: id, email, full_name, avatar_url, bio, website
- Row Level Security (RLS) habilitado
- Políticas de seguridad
- Trigger para crear profile automáticamente al registrarse
- Trigger para actualizar `updated_at`

---

### 2. Habilitar Email Authentication

1. En Supabase Dashboard → **Authentication** (sidebar izquierdo)
2. Click en **Providers**
3. Encuentra **Email** y asegúrate de que esté **habilitado** (toggle verde)
4. (Opcional) Personaliza los Email Templates en **Email Templates**

---

### 3. Configurar Site URL

1. En Supabase Dashboard → **Project Settings**
2. Click en **Authentication**
3. En **Site URL**, configura:
   - Desarrollo: `http://localhost:3000`
   - Producción: `https://tudominio.com`

4. En **Redirect URLs**, añade:
   - `http://localhost:3000/auth/callback`
   - `https://tudominio.com/auth/callback` (para producción)

---

## Probar la Autenticación

### Opción 1: Registro con Email

1. Inicia el servidor: `npm run dev`
2. Ve a: `http://localhost:3000/es/auth/register`
3. Crea una cuenta con:
   - Nombre completo
   - Email
   - Contraseña (mínimo 6 caracteres)
4. Deberías ser redirigido a `/dashboard`

### Opción 2: Login con Email

1. Ve a: `http://localhost:3000/es/auth/login`
2. Ingresa tus credenciales
3. Deberías ser redirigido a `/dashboard`

### Verificar en Supabase

1. En Supabase Dashboard → **Authentication** → **Users**
2. Deberías ver tu usuario recién creado
3. En **Table Editor** → **profiles**
4. Deberías ver tu profile con el nombre completo

---

## Configurar Google OAuth (Opcional - Siguiente Paso)

### En Google Cloud Console

1. Ve a [console.cloud.google.com](https://console.cloud.google.com)
2. Crea un proyecto nuevo (o selecciona uno existente)
3. **APIs & Services** → **OAuth consent screen**
   - Tipo: **External**
   - App name: `Velion Agency`
   - User support email: tu email
   - Developer contact: tu email
   - **Save and Continue**

4. **APIs & Services** → **Credentials**
   - **+ CREATE CREDENTIALS** → **OAuth client ID**
   - Application type: **Web application**
   - Name: `Velion Supabase Auth`
   - **Authorized redirect URIs**:
     ```
     https://nywkxzlsgynnlcvgxhii.supabase.co/auth/v1/callback
     ```
   - **CREATE**

5. Copia el **Client ID** y **Client Secret**

### En Supabase Dashboard

1. **Authentication** → **Providers**
2. Busca **Google** y haz click
3. **Enable** el toggle
4. Pega:
   - **Client ID** (de Google Cloud)
   - **Client Secret** (de Google Cloud)
5. **Save**

### Probar Google OAuth

1. Ve a: `http://localhost:3000/es/auth/login`
2. Click en "Continuar con Google"
3. Autoriza la app
4. Deberías ser redirigido a `/dashboard`

---

## Estructura de Archivos Creados

```
src/
├── lib/
│   ├── supabase/
│   │   ├── client.ts          # Cliente para componentes
│   │   ├── server.ts          # Cliente para Server Components
│   │   └── middleware.ts      # Middleware de auth
│   └── actions/
│       └── auth.ts            # Server Actions para auth
├── components/
│   ├── auth/
│   │   ├── login-form.tsx     # Formulario de login
│   │   └── register-form.tsx  # Formulario de registro
│   └── ui/
│       └── input.tsx          # Componente Input
├── app/
│   └── [locale]/
│       ├── auth/
│       │   ├── login/
│       │   │   └── page.tsx
│       │   ├── register/
│       │   │   └── page.tsx
│       │   └── callback/
│       │       └── route.ts
│       ├── dashboard/
│       │   └── page.tsx
│       └── profile/
│           └── page.tsx
└── middleware.ts              # Middleware combinado (auth + i18n)

.env.local                     # Variables de entorno
database/
├── supabase-schema.sql       # Schema SQL principal
└── supabase-schema-roles.sql # Schema de roles
```

---

## Seguridad

### Rutas Protegidas

El middleware protege automáticamente:
- `/dashboard` → requiere autenticación
- `/profile` → requiere autenticación

Si un usuario no autenticado intenta acceder, es redirigido a `/auth/login`.

### Row Level Security (RLS)

Todas las políticas están configuradas para:
- Todos pueden ver profiles
- Los usuarios solo pueden actualizar su propio profile
- Los usuarios solo pueden insertar su propio profile

---

## Próximos Pasos (Opcional)

1. **Personalizar Email Templates** en Supabase
2. **Agregar verificación de email** (requiere configurar SMTP)
3. **Implementar reset de contraseña**
4. **Agregar más providers** (GitHub, Facebook, etc.)
5. **Implementar roles y permisos**
6. **Agregar avatar upload** con Supabase Storage

---

## Troubleshooting

### Error: "Invalid login credentials"
- Verifica que el email y contraseña sean correctos
- Verifica que el usuario existe en Supabase Dashboard → Authentication → Users

### Error: "Database error saving new user"
- Asegúrate de haber ejecutado el schema SQL
- Verifica que la tabla `profiles` existe en Table Editor

### Google OAuth no funciona
- Verifica que las redirect URIs estén correctamente configuradas
- Verifica que el Client ID y Secret sean correctos
- Verifica que la Site URL en Supabase esté configurada

### Usuario creado pero no hay profile
- Verifica que el trigger `on_auth_user_created` existe
- Ejecuta manualmente en SQL Editor:
  ```sql
  select * from auth.users;
  select * from public.profiles;
  ```

---

## Checklist Final

- [ ] Ejecutar `database/supabase-schema.sql` en SQL Editor
- [ ] Habilitar Email provider en Authentication → Providers
- [ ] Configurar Site URL en Project Settings → Authentication
- [ ] Probar registro con email
- [ ] Probar login con email
- [ ] Verificar que se crea el profile automáticamente
- [ ] (Opcional) Configurar Google OAuth
- [ ] (Opcional) Probar login con Google
