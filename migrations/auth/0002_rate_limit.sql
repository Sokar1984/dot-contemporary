-- Better Auth rate-limit counters (SOK-850).
--
-- `@/lib/auth/server` sets `rateLimit.storage = "database"`, so the auth rate
-- limit is counted in this table instead of each server's process memory.
-- Counters are therefore shared by every instance and survive restarts.
--
-- Columns match better-auth's `rateLimit` model (camelCase, double-quoted).
-- Lives in migrations/auth/ next to the opt-in auth schema: copy it into
-- migrations/ together with 0001_auth.sql when an app turns sign-in on.

create table if not exists "rateLimit" (
  "id" text not null primary key,
  "key" text not null unique,
  "count" integer not null,
  "lastRequest" bigint not null
);
