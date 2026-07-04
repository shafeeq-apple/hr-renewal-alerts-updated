-- 0001_initial.sql

-- Employees
CREATE TABLE IF NOT EXISTS employees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  iqama_number text NOT NULL UNIQUE,
  iqama_expiry_date date NOT NULL,
  nationality text,
  whatsapp_number text,
  created_at timestamptz DEFAULT now()
);

-- Approvals (manager and payment flow)
CREATE TABLE IF NOT EXISTS approvals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id uuid REFERENCES employees(id) ON DELETE CASCADE,
  type text NOT NULL, -- 'manager' or 'payment'
  status text NOT NULL DEFAULT 'pending',
  selected_duration_months int,
  approved_by_whatsapp_number text,
  approved_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Payments
CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  approval_id uuid REFERENCES approvals(id) ON DELETE CASCADE,
  payment_status text DEFAULT 'pending',
  payment_confirmed_by_whatsapp_number text,
  payment_confirmed_at timestamptz,
  metadata jsonb,
  created_at timestamptz DEFAULT now()
);

-- Renewals
CREATE TABLE IF NOT EXISTS renewals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id uuid REFERENCES employees(id) ON DELETE CASCADE,
  old_expiry_date date,
  new_expiry_date date,
  duration_months int,
  completed_by text,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Audit logs
CREATE TABLE IF NOT EXISTS audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type text,
  entity_type text,
  entity_id uuid,
  performed_by text,
  performed_by_type text,
  timestamp timestamptz DEFAULT now(),
  payload jsonb
);
