-- Topic: Composite Index Ordering, Keyset Pagination & Covering Index (PostgreSQL)

-- Good composite index: Equality (tenant_id, status) -> Sort/Range (created_at DESC)
CREATE INDEX idx_orders_tenant_status_created
  ON orders (tenant_id, status, created_at DESC)
  INCLUDE (total_cents);

-- Keyset (cursor) pagination avoiding slow OFFSET 100000 scans
SELECT id, created_at, total_cents
FROM orders
WHERE tenant_id = $1
  AND status = 'paid'
  AND (created_at, id) < ($2, $3)
ORDER BY created_at DESC, id DESC
LIMIT 20;

-- Check actual execution plan (Index Only Scan vs Seq Scan)
EXPLAIN (ANALYZE, BUFFERS)
SELECT total_cents FROM orders WHERE tenant_id = 42 AND status = 'paid';
