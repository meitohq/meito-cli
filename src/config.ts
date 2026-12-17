/**
 * Where the CLI keeps its API key: `~/.meito/config.json` (directory 0700, file 0600), written by
 * `meito auth:set` and overridden by the MEITO_API_KEY and MEITO_BASE_URL environment variables.
 */

/** What the CLI needs from the file system, so tests run without touching the real one. */
export type ConfigFiles = {
  read(path: string): string | null;
  write(path: string, content: string): void;
  remove(path: string): boolean;
};

export type StoredConfig = { api_key?: string; base_url?: string };

export function configPath(home: string): string {
  return `${home.replace(/\/+$/, "")}/.meito/config.json`;
}

/**
 * The stored config, or an empty one when there is none. A file that is not JSON counts as empty,
 * reported through `warn`, so MEITO_API_KEY and `meito auth:clear` still work around it.
 */
export function readConfig(
  files: ConfigFiles,
  home: string,
  warn: (message: string) => void,
): StoredConfig {
  const path = configPath(home);
  const text = files.read(path);
  if (text === null) return {};
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    warn(
      `${path} is not valid JSON, so it is ignored; run meito auth:set again or meito auth:clear`,
    );
    return {};
  }
  if (parsed === null || typeof parsed !== "object") return {};
  const { api_key, base_url } = parsed as Record<string, unknown>;
  return {
    ...(typeof api_key === "string" ? { api_key } : {}),
    ...(typeof base_url === "string" ? { base_url } : {}),
  };
}

export function writeConfig(
  files: ConfigFiles,
  home: string,
  config: StoredConfig,
): string {
  const path = configPath(home);
  files.write(path, `${JSON.stringify(config, null, 2)}\n`);
  return path;
}

/** Where the key comes from: the environment wins over the file. */
export type KeySource = "env" | "config";

export function resolveSettings(
  env: Record<string, string | undefined>,
  stored: StoredConfig,
): { apiKey?: string; source?: KeySource; baseUrl?: string } {
  const fromEnv = env.MEITO_API_KEY?.trim();
  const apiKey = fromEnv || stored.api_key;
  const baseUrl = env.MEITO_BASE_URL?.trim() || stored.base_url;
  return {
    ...(apiKey ? { apiKey, source: fromEnv ? "env" : "config" } : {}),
    ...(baseUrl ? { baseUrl } : {}),
  };
}

/** A key as it may be shown: its prefix and last four characters. */
export function maskKey(key: string): string {
  const prefix = /^mk_(test|live)_/.exec(key)?.[0] ?? "";
  return `${prefix}…${key.slice(-4)}`;
}
