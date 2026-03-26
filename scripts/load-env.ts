import { config } from "dotenv";
import { resolve } from "node:path";

/** Load `.env` then `.env.local` (local overrides) so `tsx` scripts see the same vars as Next.js. */
export function loadEnv(): void {
  config({ path: resolve(process.cwd(), ".env") });
  config({ path: resolve(process.cwd(), ".env.local"), override: true });
}
