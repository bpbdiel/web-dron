<script setup>
import { ref } from 'vue'
import CrosshairFrame from './CrosshairFrame.vue'
import photogrammetryImage from '../assets/images/fotogrametria-3d.jpg'
import thermalInspectionImage from '../assets/images/inspeccion-termica.jpg'
import constructionTrackingImage from '../assets/images/seguimiento-obra.jpg'

const services = [
  {
    coord: 'S-01',
    title: 'Fotogrametría 3D',
    desc: 'Nubes de puntos y modelos métricos exactos a partir de miles de imágenes cenitales. Volumetrías de tierra, curvas de nivel y replanteos verificados en ±2cm.',
    specs: ['Densidad 200 pts/m²', 'Salida .LAS / .OBJ / .DXF', 'Volumetría de desmonte'],
    img: photogrammetryImage,
  },
  {
    coord: 'S-02',
    title: 'Inspección Térmica',
    desc: 'Detección de anomalías térmicas en cubiertas, fachadas e instalaciones. Localización de puentes térmicos, humedad y fallos en cerramientos antes de que escalen.',
    specs: ['Sensibilidad <50mK', 'Reporte IR con paleta ferri', 'Georreferencia por pixel'],
    img: thermalInspectionImage,
  },
  {
    coord: 'S-03',
    title: 'Seguimiento de Obra',
    desc: 'Vuelos periódicos programados que documentan el avance con ortomosaicos comparables. Reportes visuales con líneas de cota y métricas de progreso por frente.',
    specs: ['Ortomosaico semanal', 'Comparativa de fases', 'Dashboard de avance'],
    img: constructionTrackingImage,
  },
]

const active = ref(0)
</script>

<template>
  <section id="servicios" class="services">
    <div class="blueprint-grid"></div>
    <div class="services__inner">
      <header class="services__header">
        <div>
          <p class="tag-mono services__eyebrow">// Catálogo de capacidades</p>
          <h2 class="heading-mono">Servicios de misión</h2>
        </div>
        <p class="services__intro">
          Tres líneas de operación aérea diseñadas para cada fase del ciclo constructivo.
          Pasa el cursor sobre cada tarjeta para activar el escaneo.
        </p>
      </header>

      <div class="services__grid">
        <article
          v-for="(service, index) in services"
          :key="service.coord"
          class="service-card"
          :class="{ 'service-card--active': active === index }"
          @mouseenter="active = index"
          @focusin="active = index"
        >
          <p class="tag-mono service-card__coord">{{ service.coord }}</p>

          <div class="service-card__visual">
            <img :src="service.img" :alt="service.title" loading="lazy" />
            <div class="service-card__shade"></div>
            <div class="scan-sweep"></div>
            <CrosshairFrame />
            <span class="tag-mono service-card__scan">SCAN ACTIVE</span>
          </div>

          <h3 class="heading-mono">{{ service.title }}</h3>
          <p class="service-card__description">{{ service.desc }}</p>

          <ul>
            <li v-for="spec in service.specs" :key="spec">
              <span class="service-card__bullet"></span>
              <span class="service-card__spec">{{ spec }}</span>
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services {
  position: relative;
  overflow: hidden;
  border-top: 1px solid #2d3748;
  background: #0a0b0d;
  scroll-margin-top: 4rem;
}

.blueprint-grid {
  position: absolute;
  inset: 0;
  opacity: 0.2;
  pointer-events: none;
  background-image:
    linear-gradient(rgb(255 95 31 / 8%) 1px, transparent 1px),
    linear-gradient(90deg, rgb(255 95 31 / 8%) 1px, transparent 1px);
  background-size: 40px 40px;
}

.services__inner {
  position: relative;
  max-width: 1500px;
  margin: 0 auto;
  padding: 5rem 1.25rem;
}

.services__header {
  display: flex;
  margin-bottom: 3.5rem;
  flex-direction: column;
  gap: 1rem;
}

.services__eyebrow,
.service-card__coord {
  color: #ff5f1f;
}

.services__eyebrow {
  font-size: 0.75rem;
}

.services h2 {
  margin-top: 0.75rem;
  color: #e2e8f0;
  font-size: clamp(1.875rem, 5vw, 3rem);
  line-height: 1.1;
}

.services__intro {
  max-width: 28rem;
  color: rgb(226 232 240 / 65%);
  font-size: 0.875rem;
}

.services__grid {
  display: grid;
  gap: 1px;
  border: 1px solid #2d3748;
  background: #2d3748;
}

.service-card {
  position: relative;
  overflow: hidden;
  padding: 1.5rem;
  background: #0a0b0d;
  transition: background 200ms ease;
}

.service-card:hover,
.service-card--active {
  background: #0c0e12;
}

.service-card__coord {
  font-size: 0.75rem;
  opacity: 0.8;
}

.service-card__visual {
  position: relative;
  overflow: hidden;
  margin: 1.5rem 0;
  border: 1px solid #2d3748;
  aspect-ratio: 4 / 3;
}

.service-card__visual img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  transition: transform 700ms ease;
}

.service-card:hover .service-card__visual img {
  transform: scale(1.05);
}

.service-card__shade {
  position: absolute;
  inset: 0;
  background: rgb(10 11 13 / 30%);
  transition: opacity 500ms ease;
}

.service-card:hover .service-card__shade { opacity: 0.1; }

.scan-sweep {
  position: absolute;
  z-index: 1;
  top: -4rem;
  right: 0;
  left: 0;
  height: 4rem;
  opacity: 0;
  pointer-events: none;
  background: linear-gradient(to bottom, transparent, rgb(255 95 31 / 24%), rgb(255 95 31 / 70%));
}

.service-card:hover .scan-sweep {
  opacity: 1;
  animation: scan 2.1s linear infinite;
}

.service-card__scan {
  position: absolute;
  z-index: 2;
  bottom: 0.5rem;
  left: 0.5rem;
  color: #ff5f1f;
  font-size: 0.625rem;
}

.service-card h3 {
  color: #e2e8f0;
  font-size: clamp(1.25rem, 2vw, 1.5rem);
}

.service-card__description {
  margin-top: 0.75rem;
  color: rgb(226 232 240 / 70%);
  font-size: 0.875rem;
  line-height: 1.65;
}

.service-card ul {
  margin-top: 1.5rem;
  padding: 0;
  list-style: none;
}

.service-card li {
  display: flex;
  margin-top: 0.5rem;
  align-items: center;
  gap: 0.75rem;
  color: rgb(226 232 240 / 75%);
  font-size: 0.75rem;
}

.service-card__bullet {
  width: 0.375rem;
  height: 0.375rem;
  flex: 0 0 auto;
  background: #ff5f1f;
  transform: rotate(45deg);
}

.service-card__spec {
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
}

@keyframes scan {
  from { transform: translateY(0); }
  to { transform: translateY(calc(400% + 4rem)); }
}

@media (min-width: 768px) {
  .services__inner { padding: 7rem 2.5rem; }
  .services__header { flex-direction: row; align-items: flex-end; justify-content: space-between; }
  .services__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .service-card { padding: 2rem; }
}

@media (prefers-reduced-motion: reduce) {
  .scan-sweep { animation: none !important; }
  .service-card__visual img { transition: none; }
}
</style>
