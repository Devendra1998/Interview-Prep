-- Topic: Pessimistic FOR UPDATE vs Optimistic Version Locking & Job Queue SKIP LOCKED

-- 1. Pessimistic inventory reservation (prevents concurrent oversell)
BEGIN;
SELECT stock FROM inventory WHERE sku = 'SKU-1' FOR UPDATE;
UPDATE inventory SET stock = stock - 1 WHERE sku = 'SKU-1' AND stock >= 1;
COMMIT;

-- 2. Optimistic Concurrency Control (no row lock held across network round trips!)
UPDATE accounts
SET balance = balance - 100, version = version + 1
WHERE id = $1 AND version = $2 AND balance >= 100;

-- 3. Multi-worker SQL job queue without lock contention
SELECT id, payload
FROM jobs
WHERE status = 'pending'
ORDER BY created_at
LIMIT 1
FOR UPDATE SKIP LOCKED;
