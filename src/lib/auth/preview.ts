/**
 * Shared LIVE-PREVIEW OAuth client (server-only — NEVER import from the client).
 *
 * The sandbox serves each live preview on a dynamic `https://*.grok-sandbox.com`
 * URL, which can't be pre-registered per app. The broker instead exposes ONE
 * shared "preview" client that accepts any
 * `https://*.grok-sandbox.com/api/auth/oauth2/callback/*`
 * (broker: `app-builder-deployer/auth/src/preview-oauth.ts`). Supplying it lets
 * the live preview do REAL sign-in — no demo/mock users — with no platform
 * injection. When deployed the deployer injects a per-app
 * `GROK_AUTH_*` that overrides these (see `server.ts`).
 *
 * The client id is the broker's public `GROK_PREVIEW_CLIENT_ID`. The secret is
 * read from the environment (see below), never committed. This is a dedicated,
 * low-privilege client (preview-only, `*.grok-sandbox.com`).
 */
export const PREVIEW_CLIENT_ID = "grok_preview";
/**
 * The preview client secret is NOT baked into source (SOK-849): this repo is
 * public. It is read from the `GROK_PREVIEW_CLIENT_SECRET` env var at runtime.
 * When it is unset there is no fallback, so preview federation stays off
 * (fail closed) unless the deployer injected a per-app `GROK_AUTH_CLIENT_SECRET`.
 */
export const PREVIEW_CLIENT_SECRET: string | undefined =
  process.env.GROK_PREVIEW_CLIENT_SECRET?.trim() || undefined;

/** The shared auth broker issuer (OIDC discovery lives under it). */
export const GROK_ISSUER_DEFAULT = "https://auth.grok.me";

/**
 * Host patterns whose callbacks the preview client accepts. Better Auth derives
 * the live preview's real origin from the request host and validates it against
 * this list (wildcard-matched), so the OAuth `redirect_uri` becomes the concrete
 * `https://<preview-host>/api/auth/oauth2/callback/...` the broker allows.
 */
export const PREVIEW_ALLOWED_HOSTS = ["*.grok-sandbox.com"] as const;
