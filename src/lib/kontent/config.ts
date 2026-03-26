export type KontentEnvironmentConfig = {
  environmentId: string;
  deliveryApiKey?: string;
  previewApiKey?: string;
  secureApiKey?: string;
  defaultLanguage?: string;
};

function getEnv(name: string): string | undefined {
  return process.env[name];
}

/** Populated from env; `environmentId` may be empty until `.env.local` is set (build-time safe). */
export const kontentConfig: KontentEnvironmentConfig = {
  environmentId: getEnv("KONTENT_ENVIRONMENT_ID") ?? "",
  deliveryApiKey: getEnv("KONTENT_DELIVERY_API_KEY"),
  previewApiKey: getEnv("KONTENT_PREVIEW_API_KEY"),
  secureApiKey: getEnv("KONTENT_SECURE_API_KEY"),
  defaultLanguage: getEnv("KONTENT_DEFAULT_LANGUAGE"),
};

export function isKontentConfigured(): boolean {
  return Boolean(kontentConfig.environmentId.trim());
}

