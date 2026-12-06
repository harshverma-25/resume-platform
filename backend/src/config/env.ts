import "dotenv/config";

/**
 * Centralized Environment Configuration
 *
 * Single source of truth for all environment variables.
 * All modules must import from this file — never use process.env directly.
 */

function optionalEnv(name: string, defaultValue: string): string {
  return process.env[name] ?? defaultValue;
}

function requireEnvInt(name: string, defaultValue: number): number {
  const raw = process.env[name];
  if (!raw) return defaultValue;
  const parsed = parseInt(raw, 10);
  if (isNaN(parsed)) {
    throw new Error(`[Config] Environment variable ${name} must be an integer, got: "${raw}"`);
  }
  return parsed;
}

export const env = {
  NODE_ENV: optionalEnv("NODE_ENV", "development"),
  PORT: requireEnvInt("PORT", 5000),

  FRONTEND_URL: optionalEnv("FRONTEND_URL", "http://localhost:3000"),
  SITE_URL: optionalEnv("SITE_URL", "http://localhost:3000"),

  OPENROUTER_API_KEY: optionalEnv("OPENROUTER_API_KEY", ""),

  RATE_LIMIT_WINDOW_MS: requireEnvInt("RATE_LIMIT_WINDOW_MS", 15 * 60 * 1000),
  RATE_LIMIT_MAX: requireEnvInt("RATE_LIMIT_MAX", 100),
} as const;

if (!env.OPENROUTER_API_KEY) {
  console.warn("[Config] ℹ️  OPENROUTER_API_KEY is not set — ATS AI analysis will not function.");
}
