export function generateExample(assetName: string, framework: "react" | "next" = "react"): string {
  const prefix = framework === "next" ? "@/components" : "./components";
  return `import ParticleImage from "${prefix}/pixflux/ParticleImage";
import { particleConfig } from "${prefix}/pixflux/config";

export default function ${framework === "next" ? "Page" : "App"}() {
  return (
    <main style={{ maxWidth: 960, margin: "0 auto", padding: 24 }}>
      <ParticleImage
        src="/pixflux/${assetName}"
        config={particleConfig}
        alt="Interactive particle artwork"
        style={{ width: "100%" }}
      />
    </main>
  );
}
`;
}
