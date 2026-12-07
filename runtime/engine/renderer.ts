import { Application, Particle, ParticleContainer, Texture } from "pixi.js";
import type { ParticleConfig, ParticleData } from "../types";
import { resolveParticleColor } from "./utils/color";

/** Owns only its application and two private textures, never global cached assets. */
export class ParticleRenderer {
  readonly app = new Application();
  private initialized = false;
  private disposed = false;
  private container: ParticleContainer | null = null;
  private textures: Partial<Record<"circle" | "square", Texture>> = {};
  private sprites: Particle[] = [];

  async init(host: HTMLElement, width: number, height: number, maxDpr: number) {
    try {
      // Retain the last frame when scrolling re-exposes a clipped canvas region.
      await this.app.init({ width, height, resolution: Math.min(window.devicePixelRatio || 1, maxDpr), autoDensity: true, antialias: true, backgroundAlpha: 0, preserveDrawingBuffer: true, preference: "webgl", autoStart: false, sharedTicker: false });
      this.initialized = true;
      if (this.disposed) { this.release(); return; }
      this.app.canvas.setAttribute("aria-hidden", "true");
      Object.assign(this.app.canvas.style, { position: "absolute", inset: "0", display: "block", width: "100%", height: "100%" });
      host.append(this.app.canvas);
      this.container = new ParticleContainer({ dynamicProperties: { position: true, rotation: false, vertex: false, color: false } });
      this.app.stage.addChild(this.container);
      this.app.ticker.maxFPS = 60;
    } catch (error) {
      if (this.app.renderer) { this.initialized = true; this.release(); }
      else this.app.stage.destroy({ children: true });
      throw error;
    }
  }

  private texture(shape: "circle" | "square") {
    if (this.textures[shape]) return this.textures[shape]!;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 32;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas textures are unavailable.");
    context.fillStyle = "#ffffff";
    if (shape === "circle") { context.beginPath(); context.arc(16, 16, 16, 0, Math.PI * 2); context.fill(); }
    else context.fillRect(0, 0, 32, 32);
    const texture = Texture.from(canvas);
    this.textures[shape] = texture;
    return texture;
  }

  setParticles(particles: ParticleData[], config: ParticleConfig) {
    if (!this.container) return;
    const texture = this.texture(config.particle.shape);
    this.container.removeParticles();
    this.container.texture = texture;
    this.sprites = particles.map((p) => new Particle({ texture, x: p.x, y: p.y, anchorX: 0.5, anchorY: 0.5 }));
    // Avoid a spread of 50,000 arguments and the associated call-stack limit.
    this.container.particleChildren = this.sprites;
    this.style(particles, config);
  }

  style(particles: ParticleData[], config: ParticleConfig) {
    if (!this.container) return;
    const { particle, canvas } = config;
    const texture = this.texture(particle.shape);
    this.container.texture = texture;
    for (let index = 0; index < particles.length; index++) {
      const p = particles[index], sprite = this.sprites[index];
      sprite.texture = texture;
      sprite.scaleX = sprite.scaleY = particle.size / 32;
      sprite.tint = resolveParticleColor(p.color, p.baseX, particle);
      sprite.alpha = p.alpha * particle.opacity;
    }
    // Transparent WebGL clears must have zero RGB as well as zero alpha.
    // Nonzero RGB with alpha 0 is composited as white by a premultiplied canvas.
    this.app.renderer.background.color = canvas.transparent ? 0x000000 : canvas.background;
    this.app.renderer.background.alpha = canvas.transparent ? 0 : 1;
    this.container.update();
  }

  sync(particles: ParticleData[]) {
    for (let index = 0; index < particles.length; index++) {
      this.sprites[index].x = particles[index].x;
      this.sprites[index].y = particles[index].y;
    }
  }
  resize(width: number, height: number, maxDpr: number) {
    if (!this.initialized || this.disposed) return;
    this.app.renderer.resize(width, height, Math.min(window.devicePixelRatio || 1, maxDpr));
  }
  render() { if (this.initialized && !this.disposed) this.app.render(); }
  destroy() { this.disposed = true; if (this.initialized) this.release(); }
  private release() {
    if (!this.initialized) return;
    this.initialized = false;
    this.app.stop();
    this.app.destroy({ removeView: true }, { children: true });
    for (const texture of Object.values(this.textures)) texture.destroy(true);
    this.textures = {};
    this.sprites = [];
    this.container = null;
  }
}
