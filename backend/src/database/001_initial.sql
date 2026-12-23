CREATE TABLE IF NOT EXISTS insurers (
  id uuid PRIMARY KEY,
  legal_name text NOT NULL,
  brand_name text NOT NULL,
  status text NOT NULL CHECK (status IN ('draft','active','suspended')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY,
  insurer_id uuid NOT NULL REFERENCES insurers(id),
  code text NOT NULL UNIQUE,
  category text NOT NULL,
  status text NOT NULL CHECK (status IN ('draft','approved','archived')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS rate_cards (
  id uuid PRIMARY KEY,
  product_id uuid NOT NULL REFERENCES products(id),
  version integer NOT NULL,
  pricing_rule_json jsonb NOT NULL,
  status text NOT NULL CHECK (status IN ('draft','approved','expired')),
  effective_from timestamptz,
  effective_to timestamptz,
  approved_by uuid,
  UNIQUE(product_id, version)
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id bigserial PRIMARY KEY,
  actor_id uuid,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id text NOT NULL,
  metadata_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

REVOKE UPDATE, DELETE ON audit_logs FROM PUBLIC;
