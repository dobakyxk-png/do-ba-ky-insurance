# DBK Insurance — Mô hình dữ liệu logic

## Core entities

- `users(id, email, phone, status, created_at)`
- `roles(id, code)` / `user_roles(user_id, role_id)`
- `consents(id, user_id, consent_type, policy_version, granted_at, revoked_at)`
- `insurers(id, legal_name, brand_name, status)`
- `products(id, insurer_id, code, category, status)`
- `product_versions(id, product_id, version, status, effective_from, effective_to, approved_by)`
- `coverages(id, product_version_id, code, name, limit_amount, deductible, exclusions_json)`
- `rate_cards(id, product_version_id, version, pricing_rule_json, status, approved_by)`
- `quote_sessions(id, user_id, product_id, answers_json, status)`
- `quotes(id, quote_session_id, rate_card_id, premium_amount, currency, expires_at, status)`
- `orders(id, user_id, quote_id, status, total_amount, currency)`
- `payments(id, order_id, provider, provider_ref, amount, status, paid_at)`
- `policies(id, order_id, policy_no, start_at, end_at, status, certificate_uri)`
- `claims(id, policy_id, claim_no, incident_at, status, description)`
- `claim_documents(id, claim_id, object_key, sha256, content_type)`
- `partner_connections(id, partner_type, provider, credentials_ref, status)`
- `webhook_events(id, provider, event_id, payload_hash, status, received_at)`
- `knowledge_documents(id, title, version, approval_status, source_uri, approved_by)`
- `document_chunks(id, document_id, content, embedding_ref)`
- `conversations(id, user_id, handoff_status)` / `messages(id, conversation_id, role, content, citations_json)`
- `audit_logs(id, actor_id, action, entity_type, entity_id, metadata_json, created_at)`

## Invariants

1. Quote chỉ tham chiếu `rate_cards.status = approved` và còn hiệu lực.
2. Policy chỉ được phát hành khi payment success và consent hợp lệ.
3. AI retrieval chỉ lấy `knowledge_documents.approval_status = approved`.
4. Webhook dedupe bằng `(provider, event_id)` unique.
5. Audit log không update/delete bởi application role.
