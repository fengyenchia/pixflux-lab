import { normalizeConfig } from "../../runtime/default-config";
import type { ParticleConfig } from "../../runtime/types";

/** Export only the validated, serializable runtime configuration. */
export function generateConfig(config: ParticleConfig): string {
  return `import type { ParticleConfig } from "./types";\n\nexport const particleConfig = ${JSON.stringify(normalizeConfig(config), null, 2)} satisfies ParticleConfig;\n`;
}
