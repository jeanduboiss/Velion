-- Backend performance indexes for dashboard, tickets, roadmap, invoices and analytics.

CREATE INDEX IF NOT EXISTS profiles_role_idx ON profiles (role);
CREATE INDEX IF NOT EXISTS profiles_is_client_idx ON profiles (is_client);
CREATE INDEX IF NOT EXISTS profiles_created_at_idx ON profiles (created_at);
CREATE INDEX IF NOT EXISTS profiles_onboarding_completed_idx ON profiles (onboarding_completed);

CREATE INDEX IF NOT EXISTS demos_is_published_sort_order_idx ON demos (is_published, sort_order);
CREATE INDEX IF NOT EXISTS demos_industry_idx ON demos (industry);
CREATE INDEX IF NOT EXISTS demos_demo_type_idx ON demos (demo_type);
CREATE INDEX IF NOT EXISTS demos_is_featured_sort_order_idx ON demos (is_featured, sort_order);

CREATE INDEX IF NOT EXISTS demo_favorites_demo_id_idx ON demo_favorites (demo_id);

CREATE INDEX IF NOT EXISTS client_projects_client_id_idx ON client_projects (client_id);
CREATE INDEX IF NOT EXISTS client_projects_client_id_is_active_idx ON client_projects (client_id, is_active);
CREATE INDEX IF NOT EXISTS client_projects_is_active_project_name_idx ON client_projects (is_active, project_name);
CREATE INDEX IF NOT EXISTS client_projects_updated_at_idx ON client_projects (updated_at);
CREATE INDEX IF NOT EXISTS client_projects_clarity_api_token_idx ON client_projects (clarity_api_token);

CREATE INDEX IF NOT EXISTS changelog_entries_project_id_idx ON changelog_entries (project_id);
CREATE INDEX IF NOT EXISTS changelog_entries_project_id_published_at_idx ON changelog_entries (project_id, published_at);
CREATE INDEX IF NOT EXISTS changelog_entries_is_published_published_at_idx ON changelog_entries (is_published, published_at);

CREATE INDEX IF NOT EXISTS audit_logs_entity_type_created_at_idx ON audit_logs (entity_type, created_at);

CREATE INDEX IF NOT EXISTS tickets_status_created_at_idx ON tickets (status, created_at);
CREATE INDEX IF NOT EXISTS tickets_priority_created_at_idx ON tickets (priority, created_at);
CREATE INDEX IF NOT EXISTS tickets_category_idx ON tickets (category);
CREATE INDEX IF NOT EXISTS tickets_type_idx ON tickets (type);
CREATE INDEX IF NOT EXISTS tickets_author_id_idx ON tickets (author_id);
CREATE INDEX IF NOT EXISTS tickets_created_at_idx ON tickets (created_at);

CREATE INDEX IF NOT EXISTS ticket_comments_ticket_id_idx ON ticket_comments (ticket_id);
CREATE INDEX IF NOT EXISTS ticket_comments_author_id_idx ON ticket_comments (author_id);
CREATE INDEX IF NOT EXISTS ticket_label_assignments_label_id_idx ON ticket_label_assignments (label_id);

CREATE INDEX IF NOT EXISTS roadmap_items_project_id_start_date_sort_order_idx ON roadmap_items (project_id, start_date, sort_order);

CREATE INDEX IF NOT EXISTS project_documents_parent_id_idx ON project_documents (parent_id);

CREATE INDEX IF NOT EXISTS invoices_status_paid_at_idx ON invoices (status, paid_at);
CREATE INDEX IF NOT EXISTS invoices_project_id_created_at_idx ON invoices (project_id, created_at);
CREATE INDEX IF NOT EXISTS invoices_created_at_idx ON invoices (created_at);

CREATE INDEX IF NOT EXISTS invoice_items_invoice_id_idx ON invoice_items (invoice_id);

CREATE INDEX IF NOT EXISTS email_campaigns_template_id_idx ON email_campaigns (template_id);
CREATE INDEX IF NOT EXISTS email_campaigns_status_idx ON email_campaigns (status);
CREATE INDEX IF NOT EXISTS email_campaigns_created_at_idx ON email_campaigns (created_at);

CREATE INDEX IF NOT EXISTS email_logs_created_at_idx ON email_logs (created_at);
