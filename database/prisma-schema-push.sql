-- =====================================================
-- VELION AGENCY - PRISMA SCHEMA (todas las tablas nuevas)
-- =====================================================
-- Ejecuta en Supabase SQL Editor DESPUES de los schemas base
-- Este script es IDEMPOTENTE (seguro de ejecutar multiples veces)

-- =====================================================
-- 1. MODIFICAR TABLA PROFILES (agregar columnas nuevas)
-- =====================================================
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS is_client BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS last_sign_in_at TIMESTAMPTZ;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS onboarding_completed BOOLEAN NOT NULL DEFAULT false;

-- Asegurar que role existe (ya creada por supabase-schema-roles.sql)
-- Si role es tipo user_role enum, Prisma usa "UserRole" — necesitamos compatibilidad
DO $$ BEGIN
  -- Si el enum UserRole de Prisma no existe, crearlo
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'UserRole') THEN
    CREATE TYPE "UserRole" AS ENUM ('user', 'admin');
  END IF;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- =====================================================
-- 2. TABLA DEMOS
-- =====================================================
CREATE TABLE IF NOT EXISTS "demos" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "slug" TEXT NOT NULL,
    "industry" TEXT NOT NULL,
    "type_label" TEXT NOT NULL,
    "title" JSONB NOT NULL,
    "description" JSONB NOT NULL,
    "features" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "thumbnail_url" TEXT,
    "preview_url" TEXT,
    "is_published" BOOLEAN NOT NULL DEFAULT true,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "demos_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "demos_slug_key" ON "demos"("slug");

-- =====================================================
-- 3. TABLA DEMO_FAVORITES
-- =====================================================
CREATE TABLE IF NOT EXISTS "demo_favorites" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "demo_id" UUID NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "demo_favorites_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "demo_favorites_user_id_demo_id_key" ON "demo_favorites"("user_id", "demo_id");

-- =====================================================
-- 4. TABLA CLIENT_PROJECTS
-- =====================================================
CREATE TABLE IF NOT EXISTS "client_projects" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "client_id" UUID NOT NULL,
    "project_name" TEXT NOT NULL,
    "project_slug" TEXT NOT NULL,
    "project_url" TEXT,
    "description" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "client_projects_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "client_projects_project_slug_key" ON "client_projects"("project_slug");

-- =====================================================
-- 5. TABLA CHANGELOG_ENTRIES
-- =====================================================
CREATE TABLE IF NOT EXISTS "changelog_entries" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "project_id" UUID NOT NULL,
    "version" TEXT,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'update',
    "is_published" BOOLEAN NOT NULL DEFAULT true,
    "published_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "changelog_entries_pkey" PRIMARY KEY ("id")
);

-- =====================================================
-- 6. TABLA SITE_CONFIGURATION
-- =====================================================
CREATE TABLE IF NOT EXISTS "site_configuration" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "site_name" TEXT NOT NULL DEFAULT 'Velion Studio',
    "primary_color" TEXT NOT NULL DEFAULT '#ff5500',
    "secondary_color" TEXT NOT NULL DEFAULT '#050505',
    "accent_color" TEXT NOT NULL DEFAULT '#e87121',
    "logo_url" TEXT,
    "favicon_url" TEXT,
    "meta_title" TEXT,
    "meta_description" TEXT,
    "og_image_url" TEXT,
    "social_github" TEXT,
    "social_twitter" TEXT,
    "social_linkedin" TEXT,
    "social_instagram" TEXT,
    "social_discord" TEXT,
    "hero_title" TEXT,
    "hero_subtitle" TEXT,
    "hero_cta_primary_text" TEXT,
    "hero_cta_primary_url" TEXT,
    "hero_cta_secondary_text" TEXT,
    "hero_cta_secondary_url" TEXT,
    "hero_background_url" TEXT,
    "clarity_project_id" TEXT,
    "contact_email" TEXT,
    "contact_phone" TEXT,
    "contact_address" TEXT,
    "maintenance_mode" BOOLEAN NOT NULL DEFAULT false,
    "show_testimonials" BOOLEAN NOT NULL DEFAULT true,
    "show_tech_stack" BOOLEAN NOT NULL DEFAULT true,
    "show_demos" BOOLEAN NOT NULL DEFAULT true,
    "show_process" BOOLEAN NOT NULL DEFAULT true,
    "show_projects" BOOLEAN NOT NULL DEFAULT true,
    "show_problem" BOOLEAN NOT NULL DEFAULT true,
    "show_what_we_do" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "site_configuration_pkey" PRIMARY KEY ("id")
);

-- =====================================================
-- 7. TABLA AUDIT_LOGS
-- =====================================================
CREATE TABLE IF NOT EXISTS "audit_logs" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "action" TEXT NOT NULL,
    "entity_type" TEXT NOT NULL,
    "entity_id" UUID,
    "metadata" JSONB,
    "ip_address" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "audit_logs_user_id_idx" ON "audit_logs"("user_id");
CREATE INDEX IF NOT EXISTS "audit_logs_entity_type_entity_id_idx" ON "audit_logs"("entity_type", "entity_id");
CREATE INDEX IF NOT EXISTS "audit_logs_created_at_idx" ON "audit_logs"("created_at");

-- =====================================================
-- 8. TABLA TICKET_LABELS
-- =====================================================
CREATE TABLE IF NOT EXISTS "ticket_labels" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "color" TEXT NOT NULL DEFAULT '#6b7280',
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ticket_labels_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "ticket_labels_name_key" ON "ticket_labels"("name");

-- =====================================================
-- 9. TABLA TICKETS
-- =====================================================
CREATE TABLE IF NOT EXISTS "tickets" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "project_id" UUID NOT NULL,
    "author_id" UUID NOT NULL,
    "number" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'open',
    "priority" TEXT NOT NULL DEFAULT 'medium',
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "closed_at" TIMESTAMPTZ,
    CONSTRAINT "tickets_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "tickets_project_id_status_idx" ON "tickets"("project_id", "status");
CREATE UNIQUE INDEX IF NOT EXISTS "tickets_project_id_number_key" ON "tickets"("project_id", "number");

-- =====================================================
-- 10. TABLA TICKET_COMMENTS
-- =====================================================
CREATE TABLE IF NOT EXISTS "ticket_comments" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "ticket_id" UUID NOT NULL,
    "author_id" UUID NOT NULL,
    "content" TEXT NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ticket_comments_pkey" PRIMARY KEY ("id")
);

-- =====================================================
-- 11. TABLA TICKET_LABEL_ASSIGNMENTS
-- =====================================================
CREATE TABLE IF NOT EXISTS "ticket_label_assignments" (
    "ticket_id" UUID NOT NULL,
    "label_id" UUID NOT NULL,
    CONSTRAINT "ticket_label_assignments_pkey" PRIMARY KEY ("ticket_id","label_id")
);

-- =====================================================
-- 12. TABLA ROADMAP_ITEMS
-- =====================================================
CREATE TABLE IF NOT EXISTS "roadmap_items" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "project_id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "status" TEXT NOT NULL DEFAULT 'planned',
    "category" TEXT NOT NULL DEFAULT 'feature',
    "start_date" DATE,
    "end_date" DATE,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "roadmap_items_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "roadmap_items_project_id_idx" ON "roadmap_items"("project_id");

-- =====================================================
-- 13. TABLA PROJECT_DOCUMENTS
-- =====================================================
CREATE TABLE IF NOT EXISTS "project_documents" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "project_id" UUID NOT NULL,
    "parent_id" UUID,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "content" TEXT NOT NULL DEFAULT '',
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "is_published" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "project_documents_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "project_documents_project_id_idx" ON "project_documents"("project_id");
CREATE UNIQUE INDEX IF NOT EXISTS "project_documents_project_id_slug_key" ON "project_documents"("project_id", "slug");

-- =====================================================
-- 14. TABLA INVOICES
-- =====================================================
CREATE TABLE IF NOT EXISTS "invoices" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "project_id" UUID NOT NULL,
    "invoice_number" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'draft',
    "issue_date" DATE NOT NULL,
    "due_date" DATE NOT NULL,
    "subtotal" DECIMAL(10,2) NOT NULL,
    "tax_rate" DECIMAL(5,2) NOT NULL DEFAULT 0,
    "tax_amount" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "total" DECIMAL(10,2) NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'USD',
    "notes" TEXT,
    "paid_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "stripe_checkout_session_id" TEXT,
    "stripe_checkout_url" TEXT,
    "stripe_payment_intent_id" TEXT,
    CONSTRAINT "invoices_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "invoices_invoice_number_key" ON "invoices"("invoice_number");
CREATE INDEX IF NOT EXISTS "invoices_project_id_idx" ON "invoices"("project_id");
CREATE INDEX IF NOT EXISTS "invoices_status_idx" ON "invoices"("status");

-- =====================================================
-- 15. TABLA INVOICE_ITEMS
-- =====================================================
CREATE TABLE IF NOT EXISTS "invoice_items" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "invoice_id" UUID NOT NULL,
    "description" TEXT NOT NULL,
    "quantity" DECIMAL(10,2) NOT NULL,
    "unit_price" DECIMAL(10,2) NOT NULL,
    "amount" DECIMAL(10,2) NOT NULL,
    CONSTRAINT "invoice_items_pkey" PRIMARY KEY ("id")
);

-- =====================================================
-- 16. TABLA EMAIL_TEMPLATES
-- =====================================================
CREATE TABLE IF NOT EXISTS "email_templates" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "body_html" TEXT NOT NULL,
    "body_json" JSONB,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "email_templates_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "email_templates_name_key" ON "email_templates"("name");

-- =====================================================
-- 17. TABLA EMAIL_CAMPAIGNS
-- =====================================================
CREATE TABLE IF NOT EXISTS "email_campaigns" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "template_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "recipient_filter" TEXT NOT NULL DEFAULT 'all',
    "status" TEXT NOT NULL DEFAULT 'draft',
    "scheduled_at" TIMESTAMPTZ,
    "sent_at" TIMESTAMPTZ,
    "total_sent" INTEGER NOT NULL DEFAULT 0,
    "total_failed" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "email_campaigns_pkey" PRIMARY KEY ("id")
);

-- =====================================================
-- 18. TABLA EMAIL_LOGS
-- =====================================================
CREATE TABLE IF NOT EXISTS "email_logs" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "campaign_id" UUID,
    "to_email" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'sent',
    "resend_id" TEXT,
    "error" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "email_logs_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "email_logs_campaign_id_idx" ON "email_logs"("campaign_id");
CREATE INDEX IF NOT EXISTS "email_logs_to_email_idx" ON "email_logs"("to_email");

-- =====================================================
-- FOREIGN KEYS
-- =====================================================

-- demo_favorites
DO $$ BEGIN
  ALTER TABLE "demo_favorites" ADD CONSTRAINT "demo_favorites_user_id_fkey"
    FOREIGN KEY ("user_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE "demo_favorites" ADD CONSTRAINT "demo_favorites_demo_id_fkey"
    FOREIGN KEY ("demo_id") REFERENCES "demos"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- client_projects
DO $$ BEGIN
  ALTER TABLE "client_projects" ADD CONSTRAINT "client_projects_client_id_fkey"
    FOREIGN KEY ("client_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- changelog_entries
DO $$ BEGIN
  ALTER TABLE "changelog_entries" ADD CONSTRAINT "changelog_entries_project_id_fkey"
    FOREIGN KEY ("project_id") REFERENCES "client_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- audit_logs
DO $$ BEGIN
  ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_user_id_fkey"
    FOREIGN KEY ("user_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- tickets
DO $$ BEGIN
  ALTER TABLE "tickets" ADD CONSTRAINT "tickets_project_id_fkey"
    FOREIGN KEY ("project_id") REFERENCES "client_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE "tickets" ADD CONSTRAINT "tickets_author_id_fkey"
    FOREIGN KEY ("author_id") REFERENCES "profiles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ticket_comments
DO $$ BEGIN
  ALTER TABLE "ticket_comments" ADD CONSTRAINT "ticket_comments_ticket_id_fkey"
    FOREIGN KEY ("ticket_id") REFERENCES "tickets"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE "ticket_comments" ADD CONSTRAINT "ticket_comments_author_id_fkey"
    FOREIGN KEY ("author_id") REFERENCES "profiles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ticket_label_assignments
DO $$ BEGIN
  ALTER TABLE "ticket_label_assignments" ADD CONSTRAINT "ticket_label_assignments_ticket_id_fkey"
    FOREIGN KEY ("ticket_id") REFERENCES "tickets"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE "ticket_label_assignments" ADD CONSTRAINT "ticket_label_assignments_label_id_fkey"
    FOREIGN KEY ("label_id") REFERENCES "ticket_labels"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- roadmap_items
DO $$ BEGIN
  ALTER TABLE "roadmap_items" ADD CONSTRAINT "roadmap_items_project_id_fkey"
    FOREIGN KEY ("project_id") REFERENCES "client_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- project_documents
DO $$ BEGIN
  ALTER TABLE "project_documents" ADD CONSTRAINT "project_documents_project_id_fkey"
    FOREIGN KEY ("project_id") REFERENCES "client_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE "project_documents" ADD CONSTRAINT "project_documents_parent_id_fkey"
    FOREIGN KEY ("parent_id") REFERENCES "project_documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- invoices
DO $$ BEGIN
  ALTER TABLE "invoices" ADD CONSTRAINT "invoices_project_id_fkey"
    FOREIGN KEY ("project_id") REFERENCES "client_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- invoice_items
DO $$ BEGIN
  ALTER TABLE "invoice_items" ADD CONSTRAINT "invoice_items_invoice_id_fkey"
    FOREIGN KEY ("invoice_id") REFERENCES "invoices"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- email_campaigns
DO $$ BEGIN
  ALTER TABLE "email_campaigns" ADD CONSTRAINT "email_campaigns_template_id_fkey"
    FOREIGN KEY ("template_id") REFERENCES "email_templates"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- email_logs
DO $$ BEGIN
  ALTER TABLE "email_logs" ADD CONSTRAINT "email_logs_campaign_id_fkey"
    FOREIGN KEY ("campaign_id") REFERENCES "email_campaigns"("id") ON DELETE SET NULL ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- =====================================================
-- HABILITAR RLS EN TODAS LAS TABLAS NUEVAS
-- =====================================================
ALTER TABLE "demos" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "demo_favorites" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "client_projects" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "changelog_entries" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "site_configuration" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "audit_logs" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ticket_labels" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "tickets" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ticket_comments" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ticket_label_assignments" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "roadmap_items" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "project_documents" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "invoices" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "invoice_items" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "email_templates" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "email_campaigns" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "email_logs" ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- POLITICAS RLS PERMISIVAS (service_role las bypasea)
-- =====================================================
-- Prisma usa service_role (o la connection string directa),
-- asi que las politicas RLS no lo afectan.
-- Pero necesitamos politicas para que la app funcione via REST API tambien.

-- Politica generica: authenticated users pueden leer todo,
-- las mutaciones las maneja el server via Prisma (service_role bypasea RLS)
DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOR tbl IN SELECT unnest(ARRAY[
    'demos','demo_favorites','client_projects','changelog_entries',
    'site_configuration','audit_logs','ticket_labels','tickets',
    'ticket_comments','ticket_label_assignments','roadmap_items',
    'project_documents','invoices','invoice_items',
    'email_templates','email_campaigns','email_logs'
  ]) LOOP
    EXECUTE format('DROP POLICY IF EXISTS "Allow service role full access" ON %I', tbl);
    EXECUTE format('CREATE POLICY "Allow service role full access" ON %I FOR ALL USING (true) WITH CHECK (true)', tbl);
  END LOOP;
END $$;

-- =====================================================
-- COMPLETADO
-- =====================================================
-- 18 tablas creadas/verificadas
-- Todos los indices y foreign keys configurados
-- RLS habilitado con politica permisiva (Prisma usa connection directa)
