# Sistema de Roles y Administración

## Lo que se ha implementado

### 1. Sistema de Roles
- Campo `role` en tabla `profiles` (enum: 'user', 'admin')
- Funciones de verificación de permisos
- Middleware que protege rutas de admin
- Panel de administración completo
- Gestión de usuarios y roles

### 2. Páginas Creadas
- `/admin` - Panel principal de administración
- `/admin/users` - Gestión de usuarios
- Dashboard actualizado con enlace a admin (solo visible para admins)

### 3. Funciones de Permisos
```typescript
isAdmin()                          // Verifica si el usuario actual es admin
requireAdmin()                     // Lanza error si no es admin
getCurrentUserProfile()            // Obtiene perfil con rol
getAllUsers()                      // Lista todos los usuarios (solo admin)
updateUserRole(userId, newRole)    // Cambia rol de usuario (solo admin)
```

---

## Cómo hacer tu usuario ADMIN

### Opción 1: Hacer admin al primer usuario (Recomendado)

**Paso 1:** Ejecuta el schema de roles en Supabase

1. Ve a [Supabase Dashboard](https://app.supabase.com/project/nywkxzlsgynnlcvgxhii)
2. Sidebar → **SQL Editor**
3. Click **New Query**
4. Copia todo el contenido de `database/supabase-schema-roles.sql`
5. Pega y ejecuta (Run o Cmd+Enter)

**Paso 2:** Regístrate como usuario normal

```bash
npm run dev
```

- Ve a `http://localhost:3000/es/auth/register`
- Crea tu cuenta (este será el primer usuario)
- Serás redirigido al dashboard

**Paso 3:** Ejecuta la función para hacer admin al primer usuario

En Supabase SQL Editor:

```sql
SELECT public.make_first_user_admin();
```

**Paso 4:** Refresca la página

- Cierra sesión y vuelve a iniciar sesión
- O simplemente refresca el dashboard
- Ahora verás el botón "Panel de Administración"

---

### Opción 2: Hacer admin por email

Si ya tienes un usuario creado, ejecuta esto en Supabase SQL Editor:

```sql
-- Reemplaza 'tu@email.com' con tu email real
UPDATE public.profiles
SET role = 'admin'
WHERE email = 'tu@email.com';
```

Luego refresca la página o cierra/inicia sesión.

---

### Opción 3: Hacer admin por ID

Si conoces el ID de tu usuario:

```sql
-- Reemplaza 'UUID-AQUI' con el ID de tu usuario
UPDATE public.profiles
SET role = 'admin'
WHERE id = 'UUID-AQUI';
```

---

## Verificar que eres Admin

### Método 1: SQL Query

En Supabase SQL Editor:

```sql
-- Ver todos los admins
SELECT id, email, full_name, role, created_at
FROM public.profiles
WHERE role = 'admin';
```

### Método 2: Dashboard

1. Inicia sesión en tu app
2. Ve al dashboard
3. Si eres admin, verás el botón **"Panel de Administración"**

---

## Rutas Protegidas

El middleware protege automáticamente estas rutas:

| Ruta | Requiere | Redirección si no cumple |
|------|----------|--------------------------|
| `/dashboard` | Usuario autenticado | `/auth/login` |
| `/profile` | Usuario autenticado | `/auth/login` |
| `/admin/*` | Usuario autenticado + rol admin | `/dashboard` |

---

## Panel de Administración

### Características del Panel Admin:

**Dashboard Principal (`/admin`)**
- Vista general del sistema
- Links a secciones de gestión
- Información del admin actual

**Gestión de Usuarios (`/admin/users`)**
- Lista todos los usuarios registrados
- Muestra: nombre, email, rol, fecha de registro, último acceso
- Toggle para cambiar roles (user ↔ admin)
- Actualización en tiempo real

**Componentes:**
- `UserRoleToggle` - Cambia roles de usuario con un click
- Protección automática - Solo admins pueden acceder

---

## Estructura de Archivos

```
src/
├── lib/
│   └── auth/
│       └── permissions.ts              # Funciones de verificación de permisos
├── app/
│   └── [locale]/
│       ├── admin/
│       │   ├── page.tsx                # Panel principal de admin
│       │   └── users/
│       │       └── page.tsx            # Gestión de usuarios
│       └── dashboard/
│           └── page.tsx                # Actualizado con link a admin
└── components/
    └── admin/
        └── user-role-toggle.tsx        # Toggle de roles

database/
└── supabase-schema-roles.sql          # Schema SQL para roles
```

---

## Flujo de Prueba Completo

1. **Ejecutar schema de roles** en Supabase
   ```sql
   -- Ejecutar database/supabase-schema-roles.sql
   ```

2. **Registrar primer usuario**
   - Ir a `/auth/register`
   - Crear cuenta

3. **Hacer admin al primer usuario**
   ```sql
   SELECT public.make_first_user_admin();
   ```

4. **Verificar en dashboard**
   - Recargar página
   - Ver botón "Panel de Administración"

5. **Acceder al panel admin**
   - Click en "Panel de Administración"
   - Ver `/admin`

6. **Gestionar usuarios**
   - Ir a "Usuarios"
   - Cambiar roles con los toggles
   - Verificar que solo admins pueden cambiar roles

---

## Debugging

### Verificar rol actual del usuario

```sql
SELECT id, email, role
FROM public.profiles
WHERE email = 'tu@email.com';
```

### Ver todos los usuarios y sus roles

```sql
SELECT id, email, full_name, role
FROM public.profiles
ORDER BY created_at ASC;
```

### Ver función is_admin

```sql
-- Verifica si un usuario específico es admin
SELECT public.is_admin('UUID-DEL-USUARIO');
```

### Logs del trigger

El trigger registra en logs cuando hace admin al primer usuario:
```sql
-- Ver logs recientes
SELECT * FROM pg_stat_statements WHERE query LIKE '%make_first_user_admin%';
```

---

## Seguridad

### Políticas RLS Implementadas:

1. **Perfiles visibles para todos** (lectura)
2. **Usuarios solo pueden actualizar su propio perfil** (excepto admins)
3. **Solo admins pueden cambiar roles**
4. **Middleware verifica rol antes de acceder a `/admin`**

### Mejores Prácticas:

- Nunca expongas la función `make_first_user_admin()` en el cliente
- Siempre usa `requireAdmin()` en server actions de admin
- El middleware protege las rutas automáticamente
- Los roles se verifican en la base de datos, no en cookies

---

## Próximos Pasos (Opcional)

1. **Auditoría de cambios de roles**
   - Crear tabla `role_changes_log`
   - Registrar quién cambió qué rol y cuándo

2. **Más roles**
   - Agregar 'moderator', 'editor', etc.
   - Sistema de permisos granular

3. **Notificaciones**
   - Enviar email cuando se cambia un rol
   - Notificar al usuario cuando es promovido

4. **Dashboard de estadísticas**
   - Gráficas de usuarios por rol
   - Actividad de admins
   - Métricas de uso

---

## Checklist

- [ ] Ejecutar `database/supabase-schema.sql` (schema principal)
- [ ] Ejecutar `database/supabase-schema-roles.sql` (sistema de roles)
- [ ] Registrar primer usuario en `/auth/register`
- [ ] Ejecutar `SELECT public.make_first_user_admin();`
- [ ] Verificar que aparece botón de admin en dashboard
- [ ] Acceder a `/admin` y ver panel
- [ ] Probar gestión de usuarios en `/admin/users`
- [ ] Crear segundo usuario como 'user'
- [ ] Verificar que user no puede acceder a `/admin`
- [ ] Cambiar rol de segundo usuario desde panel admin
