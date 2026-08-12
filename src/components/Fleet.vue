<script setup>
import droneImage from '../assets/images/dron-ae-heron.jpg'

const specs = [
  { label: 'Tiempo de vuelo', value: '48 min' },
  { label: 'Cámara cinemática', value: '8K / 1” CMOS' },
  { label: 'Estabilización', value: '3 ejes / 360°' },
  { label: 'Precisión RTK', value: '±2 cm' },
  { label: 'Resistencia al viento', value: '15 m/s' },
  { label: 'Carga útil térmica', value: '640×512 px' },
]
</script>

<template>
  <section id="flota" class="fleet">
    <div class="fleet__blueprint"></div>
    <div class="fleet__inner">
      <header class="fleet__header">
        <p class="tag-mono fleet__eyebrow">// Inventario de flota</p>
        <h2 class="heading-mono">Equipo de registro</h2>
      </header>

      <div class="fleet__layout">
        <div>
          <div class="fleet__visual">
            <img
              :src="droneImage"
              alt="Dron de inspección industrial"
              loading="lazy"
            />
            <span class="fleet__measure fleet__measure--left"></span>
            <span class="fleet__measure fleet__measure--right"></span>
            <span class="fleet__measure fleet__measure--bottom"></span>
            <span class="tag-mono fleet__measure-label">L1</span>
          </div>
          <p class="tag-mono fleet__unit">UNIDAD · AE-HERON MK-IV</p>
        </div>

        <div>
          <p class="fleet__description">
            Plataforma multirrotor de ala fija híbrida, calibrada para misiones de larga
            duración sobre polígonos industriales. Sensores intercambiables cinemáticos y térmicos.
          </p>
          <div class="fleet__specs">
            <div v-for="spec in specs" :key="spec.label" class="fleet__spec">
              <p class="tag-mono fleet__spec-label">{{ spec.label }}</p>
              <p class="heading-mono fleet__spec-value">{{ spec.value }}</p>
            </div>
          </div>
          <div class="fleet__certification">
            <span></span>
            <p>Certificación STS · Operador Cat. Específica vigente</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fleet {
  position: relative;
  overflow: hidden;
  border-top: 1px solid #2d3748;
  background: #0c0e12;
  scroll-margin-top: 4rem;
}

.fleet__blueprint {
  position: absolute;
  inset: 0;
  opacity: 0.2;
  pointer-events: none;
  background-image:
    linear-gradient(rgb(255 95 31 / 8%) 1px, transparent 1px),
    linear-gradient(90deg, rgb(255 95 31 / 8%) 1px, transparent 1px);
  background-size: 40px 40px;
}

.fleet__inner {
  position: relative;
  max-width: 1500px;
  margin: 0 auto;
  padding: 5rem 1.25rem;
}

.fleet__header { margin-bottom: 3.5rem; }

.fleet__eyebrow {
  color: #ff5f1f;
  font-size: 0.75rem;
}

.fleet h2 {
  margin-top: 0.75rem;
  color: #e2e8f0;
  font-size: clamp(1.875rem, 5vw, 3rem);
  line-height: 1.1;
}

.fleet__layout {
  display: grid;
  align-items: center;
  gap: 2.5rem;
}

.fleet__visual {
  position: relative;
  padding: 1.5rem;
  border: 1px solid #2d3748;
  background: #0a0b0d;
}

.fleet__visual img {
  display: block;
  width: 100%;
  margin: 0 auto;
  aspect-ratio: 3 / 2;
  object-fit: contain;
}

.fleet__measure {
  position: absolute;
  display: block;
  background: #ff5f1f;
}

.fleet__measure--left,
.fleet__measure--right {
  top: 50%;
  width: 2.5rem;
  height: 1px;
  transform: translateY(-50%);
}

.fleet__measure--left { left: 1.5rem; }
.fleet__measure--right { right: 1.5rem; }

.fleet__measure--bottom {
  bottom: 1.5rem;
  left: 50%;
  width: 1px;
  height: 2.5rem;
  transform: translateX(-50%);
}

.fleet__measure-label {
  position: absolute;
  top: 50%;
  left: 1.5rem;
  color: #ff5f1f;
  font-size: 0.68rem;
  transform: translate(-120%, -50%);
}

.fleet__unit {
  margin-top: 0.75rem;
  color: rgb(226 232 240 / 60%);
  font-size: 0.68rem;
  text-align: center;
}

.fleet__description {
  max-width: 28rem;
  color: rgb(226 232 240 / 70%);
  font-size: 0.875rem;
  line-height: 1.7;
}

.fleet__specs {
  display: grid;
  margin-top: 2rem;
  gap: 1px;
  border: 1px solid #2d3748;
  background: #2d3748;
}

.fleet__spec {
  padding: 1.25rem;
  background: #0a0b0d;
}

.fleet__spec-label {
  color: rgb(226 232 240 / 55%);
  font-size: 0.65rem;
}

.fleet__spec-value {
  margin-top: 0.25rem;
  color: #ff5f1f;
  font-size: 1.125rem;
}

.fleet__certification {
  display: flex;
  margin-top: 1.5rem;
  align-items: center;
  gap: 0.75rem;
  color: rgb(226 232 240 / 60%);
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
  font-size: 0.75rem;
}

.fleet__certification span {
  width: 2rem;
  height: 1px;
  flex: 0 0 auto;
  background: #2d3748;
}

@media (min-width: 640px) {
  .fleet__specs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (min-width: 768px) {
  .fleet__inner { padding: 7rem 2.5rem; }
  .fleet__visual { padding: 2.5rem; }
}

@media (min-width: 1024px) {
  .fleet__layout { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
