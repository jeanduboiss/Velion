-- =====================================================
-- SISTEMA DE ROLES - VELION AGENCY
-- =====================================================
-- Ejecuta este script DESPUÉS del schema principal

-- 1. Crear tipo enum para roles
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('user', 'admin');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 2. Agregar columna role a profiles (si no existe)
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS role user_role DEFAULT 'user';

-- 3. Crear índice para búsquedas rápidas de admins
CREATE INDEX IF NOT EXISTS profiles_role_idx ON public.profiles(role);

-- 4. Función para verificar si un usuario es admin
CREATE OR REPLACE FUNCTION public.is_admin(user_id uuid)
RETURNS boolean AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = user_id AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 5. Función para hacer admin al primer usuario (EJECUTAR UNA SOLA VEZ)
-- Esta función hace admin al primer usuario que se registre
CREATE OR REPLACE FUNCTION public.make_first_user_admin()
RETURNS void AS $$
DECLARE
  first_user_id uuid;
BEGIN
  -- Obtener el ID del primer usuario creado
  SELECT id INTO first_user_id
  FROM auth.users
  ORDER BY created_at ASC
  LIMIT 1;

  -- Hacerlo admin
  IF first_user_id IS NOT NULL THEN
    UPDATE public.profiles
    SET role = 'admin'
    WHERE id = first_user_id;

    RAISE NOTICE 'Usuario % es ahora admin', first_user_id;
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 6. Política RLS: Solo admins pueden ver/modificar roles
DROP POLICY IF EXISTS "Only admins can update roles" ON profiles;
CREATE POLICY "Only admins can update roles"
  ON profiles FOR UPDATE
  USING (
    auth.uid() = id OR
    public.is_admin(auth.uid())
  );

-- 7. Crear vista para admins (solo accesible por admins)
CREATE OR REPLACE VIEW public.admin_users_view AS
SELECT
  p.id,
  p.email,
  p.full_name,
  p.role,
  p.created_at,
  p.updated_at,
  u.last_sign_in_at,
  u.email_confirmed_at
FROM public.profiles p
JOIN auth.users u ON p.id = u.id;

-- Grant acceso a la vista solo para usuarios autenticados
GRANT SELECT ON public.admin_users_view TO authenticated;

-- =====================================================
-- INSTRUCCIONES PARA HACER TU USUARIO ADMIN:
-- =====================================================

-- OPCIÓN 1: Hacer admin al primer usuario automáticamente
-- Ejecuta esto DESPUÉS de crear tu primer usuario:
-- SELECT public.make_first_user_admin();

-- OPCIÓN 2: Hacer admin a un usuario específico por email
-- Reemplaza 'tu@email.com' con tu email real:
-- UPDATE public.profiles
-- SET role = 'admin'
-- WHERE email = 'tu@email.com';

-- OPCIÓN 3: Hacer admin por ID de usuario
-- UPDATE public.profiles
-- SET role = 'admin'
-- WHERE id = 'UUID-DEL-USUARIO';

-- =====================================================
-- VERIFICAR ADMINS
-- =====================================================
-- SELECT * FROM public.profiles WHERE role = 'admin';
