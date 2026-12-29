/**
 * Topic: Database & Storage Workload Selector
 * Run: node 02-database-and-storage-decision-tree.ts
 */
type Workload =
  | "transactional-crud"
  | "ephemeral-rate-limit"
  | "massive-write-iot"
  | "fulltext-faceted-search"
  | "olap-analytics"
  | "media-blobs";

const DB_SELECTOR: Record<Workload, { primary: string; note: string }> = {
  "transactional-crud": { primary: "PostgreSQL", note: "Default choice: ACID + joins + JSONB + pgvector." },
  "ephemeral-rate-limit": { primary: "Redis", note: "Sub-ms RAM structures, TTL, Sorted Sets & Lua atomicity." },
  "massive-write-iot": { primary: "Cassandra / DynamoDB", note: "Predictable single-digit ms writes partitioned by key." },
  "fulltext-faceted-search": { primary: "Elasticsearch / Meilisearch", note: "Inverted index, fuzzy typos & facets." },
  "olap-analytics": { primary: "ClickHouse / BigQuery", note: "Columnar scans across billions of append-only events." },
  "media-blobs": { primary: "S3 / R2 + CloudFront CDN", note: "Store presigned URLs in DB, bytes in object storage." },
};

console.log("Default SaaS DB:", DB_SELECTOR["transactional-crud"]);
console.log("Rate limiter & cache:", DB_SELECTOR["ephemeral-rate-limit"]);
console.log("User uploads:", DB_SELECTOR["media-blobs"]);
