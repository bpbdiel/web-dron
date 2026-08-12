<script setup>
import { reactive } from 'vue'
import heroImage from '../assets/images/hero-obra-cenital.jpg'

const coords = reactive({ x: 0, y: 0 })
const stats = [
  { value: '1.2K', label: 'Hectáreas mapeadas' },
  { value: '±2cm', label: 'Precisión GCP' },
  { value: '48min', label: 'Tiempo de vuelo' },
  { value: '8K', label: 'Resolución cinemática' },
]

function updateCoords(event) {
  const bounds = event.currentTarget.getBoundingClientRect()
  coords.x = Math.round(((event.clientX - bounds.left) / bounds.width) * 1000) / 10
  coords.y = Math.round(((event.clientY - bounds.top) / bounds.height) * 1000) / 10
}

function formatCoord(value) {
  return String(value.toFixed(1)).padStart(5, '0')
}
</script>

<template>
  <section id="top" class="hero" @mousemove="updateCoords">
    <div class="hero__background">
      <img
        :src="heroImage"
        alt="Vista cenital de obra de construcción desde dron"
      />
      <div class="hero__gradient-vertical"></div>
      <div class="hero__gradient-horizontal"></div>
    </div>

    <div class="hero__blueprint"></div>

    <div class="hero__telemetry" aria-hidden="true">
      <p class="tag-mono hero__telemetry--top-left">N 40.4168° / W 3.7038°</p>
      <p class="tag-mono hero__telemetry--top-right">ALT 120M · FOCAL 24MM</p>
      <p class="tag-mono hero__telemetry--bottom-left">SECTOR 04 · GRID A7</p>
      <p class="tag-mono hero__telemetry--bottom-right">
        LIVE FEED · {{ formatCoord(coords.x) }}X · {{ formatCoord(coords.y) }}Y
      </p>
    </div>

    <div class="hero__inner">
      <div class="hero__content">
        <div class="hero__eyebrow">
          <span></span>
          <p class="tag-mono">Inteligencia aérea · Construcción 4.0</p>
        </div>
        <h1 class="heading-mono">
          EL OJO<br />
          <span>ORTOGONAL</span><br />
          DE LA OBRA
        </h1>
        <p class="hero__description">
          Transformamos el sitio de construcción en datos de alta resolución.
          Fotogrametría, inspección térmica y seguimiento de obra con precisión geométrica.
        </p>
        <div class="hero__actions">
          <a href="#mision" class="hero__primary">Solicitar despliegue <span>→</span></a>
          <a href="#servicios" class="hero__secondary">Ver capacidades</a>
        </div>
      </div>

      <div class="hero__stats">
        <div v-for="stat in stats" :key="stat.label" class="hero__stat">
          <p class="heading-mono hero__stat-value">{{ stat.value }}</p>
          <p class="tag-mono hero__stat-label">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; width: 100%; min-height: 100vh; overflow: hidden; background: #0a0b0d; cursor: crosshair; }
.hero__background, .hero__background img, .hero__gradient-vertical, .hero__gradient-horizontal, .hero__blueprint { position: absolute; inset: 0; }
.hero__background img { width: 100%; height: 100%; object-fit: cover; opacity: 0.7; }
.hero__gradient-vertical { background: linear-gradient(to bottom, rgb(10 11 13 / 60%), transparent 50%, #0a0b0d); }
.hero__gradient-horizontal { background: linear-gradient(to right, rgb(10 11 13 / 70%), transparent); }
.hero__blueprint { opacity: 0.4; pointer-events: none; background-image: linear-gradient(rgb(226 232 240 / 8%) 1px, transparent 1px), linear-gradient(90deg, rgb(226 232 240 / 8%) 1px, transparent 1px); background-size: 48px 48px; }
.hero__telemetry { position: absolute; z-index: 10; inset: 0; pointer-events: none; color: rgb(226 232 240 / 55%); font-size: 0.625rem; }
.hero__telemetry p { position: absolute; }
.hero__telemetry--top-left { top: 6rem; left: 1.25rem; }
.hero__telemetry--top-right { top: 6rem; right: 1.25rem; text-align: right; }
.hero__telemetry--bottom-left { bottom: 1.5rem; left: 1.25rem; }
.hero__telemetry--bottom-right { right: 1.25rem; bottom: 1.5rem; text-align: right; }
.hero__inner { position: relative; z-index: 20; display: flex; max-width: 1500px; min-height: 100vh; margin: 0 auto; padding: 7.5rem 1.25rem 4.5rem; flex-direction: column; justify-content: center; }
.hero__content { max-width: 48rem; }
.hero__eyebrow { display: flex; margin-bottom: 1.5rem; align-items: center; gap: 0.75rem; color: #ff5f1f; font-size: 0.65rem; }
.hero__eyebrow > span { width: 3rem; height: 1px; flex: 0 0 auto; background: #ff5f1f; }
.hero h1 { color: #e2e8f0; font-size: clamp(2.5rem, 8vw, 6rem); line-height: 0.95; }
.hero h1 > span { color: #ff5f1f; text-shadow: 0 0 24px rgb(255 95 31 / 35%); }
.hero__description { max-width: 36rem; margin-top: 2rem; color: rgb(226 232 240 / 75%); font-size: 0.875rem; line-height: 1.7; }
.hero__actions { display: flex; margin-top: 2.5rem; flex-wrap: wrap; align-items: center; gap: 1rem; }
.hero__actions a { padding: 1rem 1.75rem; font-size: 0.75rem; letter-spacing: 0.25em; text-transform: uppercase; text-decoration: none; transition: 180ms ease; }
.hero__primary { background: #ff5f1f; color: #0a0b0d; }
.hero__primary span { margin-left: 0.75rem; }
.hero__primary:hover { box-shadow: 0 0 30px rgb(255 95 31 / 50%); }
.hero__secondary { border: 1px solid #2d3748; color: #e2e8f0; }
.hero__secondary:hover { border-color: #ff5f1f; color: #ff5f1f; }
.hero__actions a:focus-visible { outline: 2px solid #ff5f1f; outline-offset: 2px; }
.hero__stats { display: grid; margin-top: 4rem; border: 1px solid #2d3748; gap: 1px; grid-template-columns: repeat(2, minmax(0, 1fr)); background: #2d3748; }
.hero__stat { position: relative; padding: 1.25rem; background: rgb(10 11 13 / 92%); }
.hero__stat-value { color: #ff5f1f; font-size: clamp(1.875rem, 4vw, 2.25rem); }
.hero__stat-label { margin-top: 0.5rem; color: rgb(226 232 240 / 55%); font-size: 0.58rem; }
@media (max-width: 639px) { .hero__telemetry--top-right, .hero__telemetry--bottom-left { display: none; } .hero__telemetry--bottom-right { right: auto; left: 1.25rem; } }
@media (min-width: 768px) { .hero__inner { padding-right: 2.5rem; padding-left: 2.5rem; } .hero__description { font-size: 1rem; } .hero__stats { margin-top: 6rem; grid-template-columns: repeat(4, minmax(0, 1fr)); } .hero__telemetry--top-left, .hero__telemetry--bottom-left { left: 2.5rem; } .hero__telemetry--top-right, .hero__telemetry--bottom-right { right: 2.5rem; } }
@media (prefers-reduced-motion: reduce) { .hero__actions a { transition: none; } }
</style>
