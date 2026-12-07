import type { Ticker } from "pixi.js";
import type { ParticleConfig, ParticleData, RuntimeStats } from "../types";
import { normalizeConfig } from "../default-config";
import { animationTarget, imageMapping } from "./animation";
import { loadImage } from "./image-loader";
import { pointerForce, type PointerState } from "./interaction";
import { generateParticles } from "./particle-generator";
import { integrateParticle } from "./physics";
import { sampleImage, type PixelSample } from "./pixel-sampler";
import { ParticleRenderer } from "./renderer";

export class ParticleEngine {
  private config: ParticleConfig;
  private renderer: ParticleRenderer | null = null;
  private sample: PixelSample | null = null;
  private particles: ParticleData[] = [];
  private pointer: PointerState = { x: 0, y: 0, active: false };
  private controller = new AbortController();
  private cleanup: (() => void)[] = [];
  private disposed = false;
  private ready = false;
  private paused = false;
  private visible = true;
  private reduced = false;
  private width = 1;
  private height = 1;
  private time = 0;
  private assembleStartedAt = 0;
  private dispersionStartedAt = 0;
  private accumulator = 0;
  private statsTime = 0;
  private statsFrames = 0;
  private initTime = 0;
  private report?: (stats: RuntimeStats) => void;

  constructor(private host: HTMLElement, config: ParticleConfig, onStats?: (stats: RuntimeStats) => void) {
    this.config = normalizeConfig(config);
    this.report = onStats;
  }

  async init(src: string) {
    const start = performance.now();
    const image = await loadImage(src, this.controller.signal);
    if (this.disposed) return;
    this.sample = sampleImage(image);
    const rect = this.host.getBoundingClientRect();
    this.width = Math.max(1, rect.width); this.height = Math.max(1, rect.height);
    const renderer = new ParticleRenderer();
    this.renderer = renderer;
    await renderer.init(this.host, this.width, this.height, this.config.performance.maxDpr);
    if (this.disposed) { renderer.destroy(); return; }
    this.ready = true;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.reduced = motion.matches;
    this.rebuild();
    renderer.app.ticker.add(this.tick);
    this.bindEvents(motion);
    this.initTime = performance.now() - start;
    this.emit(0, 0);
    this.syncPlayback();
  }

  private rebuild() {
    if (!this.sample || !this.renderer || !this.ready) return;
    const config = this.config;
    const mobile = window.matchMedia("(pointer: coarse)").matches;
    const effective = mobile ? { ...config, performance: { ...config.performance, maxParticles: Math.min(10000, config.performance.maxParticles) } } : config;
    this.particles = generateParticles(this.sample, effective);
    this.restartTimeline();
    this.resetPositions();
    this.renderer.setParticles(this.particles, config);
    this.renderer.render();
    this.emit(0, 0);
  }

  private mapping() { return imageMapping(this.width, this.height, this.sample?.aspectRatio ?? 1, this.config.canvas.imageScale); }
  private animationTimes() { return { assemble: this.time - this.assembleStartedAt, dispersion: this.time - this.dispersionStartedAt }; }
  private restartTimeline() {
    this.time = 0; this.assembleStartedAt = 0; this.dispersionStartedAt = 0; this.accumulator = 0;
  }
  private resetPositions() {
    const map = this.mapping(), elapsed = this.animationTimes();
    for (const p of this.particles) {
      const target = animationTarget(p, this.time, this.config, map, this.reduced, elapsed);
      p.x = target.x; p.y = target.y; p.vx = p.vy = 0;
    }
  }

  updateConfig(input: ParticleConfig) {
    const next = normalizeConfig(input), previous = this.config;
    this.config = next;
    if (!this.ready || !this.renderer) return;
    if (next.seed !== previous.seed || next.particle.density !== previous.particle.density || next.performance.maxParticles !== previous.performance.maxParticles) {
      this.rebuild();
    } else {
      this.renderer.style(this.particles, next);
      const startsAssemble = next.animation.assemble.enabled && !previous.animation.assemble.enabled;
      if (startsAssemble) this.assembleStartedAt = this.time;
      if (next.animation.dispersion.enabled && !previous.animation.dispersion.enabled) this.dispersionStartedAt = this.time;
      if (startsAssemble || next.canvas.imageScale !== previous.canvas.imageScale || next.particle.jitter !== previous.particle.jitter || this.reduced) {
        this.resetPositions(); this.renderer.sync(this.particles);
      }
      this.renderer.render();
    }
    if (next.performance.maxDpr !== previous.performance.maxDpr) this.resize();
  }
  setPaused(paused: boolean) { if (this.paused === paused) return; this.paused = paused; this.pointer.active = false; this.syncPlayback(); }
  setStatsCallback(callback?: (stats: RuntimeStats) => void) { this.report = callback; }
  replay() {
    this.restartTimeline();
    this.pointer.active = false;
    if (!this.ready || !this.renderer) return;
    this.resetPositions(); this.renderer.sync(this.particles); this.renderer.render();
  }

  private tick = (ticker: Ticker) => {
    if (this.disposed || !this.ready || !this.renderer) return;
    const elapsed = Math.max(0, Math.min(ticker.elapsedMS, 50)) / 1000;
    this.accumulator = Math.min(this.accumulator + elapsed, 0.05);
    const step = 1 / 120, map = this.mapping();
    while (this.accumulator >= step) {
      this.time += step;
      const elapsed = this.animationTimes();
      for (const p of this.particles) {
        const target = animationTarget(p, this.time, this.config, map, false, elapsed);
        integrateParticle(p, target, pointerForce(p, this.pointer, this.config), step, this.config);
      }
      this.accumulator -= step;
    }
    this.renderer.sync(this.particles);
    this.statsTime += ticker.elapsedMS;
    this.statsFrames++;
    if (this.statsTime >= 500) {
      this.emit(this.statsFrames * 1000 / this.statsTime, this.statsTime / this.statsFrames);
      this.statsTime = 0; this.statsFrames = 0;
    }
  };

  private emit(fps: number, frameTime: number) { this.report?.({ particleCount: this.particles.length, fps, frameTime, initTime: this.initTime }); }
  private syncPlayback() {
    if (!this.ready || !this.renderer || this.disposed) return;
    const active = !this.paused && !this.reduced && this.visible && !document.hidden;
    if (active) this.renderer.app.start();
    else { this.renderer.app.stop(); this.emit(0, 0); }
    this.statsTime = 0; this.statsFrames = 0; this.accumulator = 0;
  }
  private resize = () => {
    if (!this.ready || !this.renderer || this.disposed) return;
    const rect = this.host.getBoundingClientRect();
    this.width = Math.max(1, rect.width); this.height = Math.max(1, rect.height);
    this.renderer.resize(this.width, this.height, this.config.performance.maxDpr);
    this.resetPositions(); this.renderer.sync(this.particles); this.renderer.render();
  };
  private bindEvents(motion: MediaQueryList) {
    const coordinate = (event: PointerEvent) => {
      const rect = this.host.getBoundingClientRect();
      this.pointer.x = (event.clientX - rect.left) * this.width / Math.max(1, rect.width);
      this.pointer.y = (event.clientY - rect.top) * this.height / Math.max(1, rect.height);
      this.pointer.active = !this.paused && !this.reduced;
    };
    const leave = () => { this.pointer.active = false; };
    const up = (event: PointerEvent) => { if (event.pointerType !== "mouse") leave(); };
    const visibility = () => { leave(); this.syncPlayback(); };
    const reduced = () => {
      this.reduced = motion.matches;
      this.replay(); this.syncPlayback();
    };
    const events: [string, EventListener][] = [["pointermove", coordinate as EventListener], ["pointerdown", coordinate as EventListener], ["pointerleave", leave], ["pointercancel", leave], ["pointerup", up as EventListener]];
    for (const [name, handler] of events) this.host.addEventListener(name, handler);
    document.addEventListener("visibilitychange", visibility);
    motion.addEventListener("change", reduced);
    const resize = new ResizeObserver(this.resize);
    resize.observe(this.host);
    const intersection = new IntersectionObserver(([entry]) => { this.visible = entry.isIntersecting; this.syncPlayback(); });
    intersection.observe(this.host);
    this.cleanup.push(() => { for (const [name, handler] of events) this.host.removeEventListener(name, handler); document.removeEventListener("visibilitychange", visibility); motion.removeEventListener("change", reduced); resize.disconnect(); intersection.disconnect(); });
  }

  destroy() {
    if (this.disposed) return;
    this.disposed = true; this.ready = false;
    this.controller.abort();
    for (const dispose of this.cleanup) dispose();
    this.cleanup = [];
    this.renderer?.destroy(); this.renderer = null;
    this.particles = []; this.sample = null; this.report = undefined;
  }
}
