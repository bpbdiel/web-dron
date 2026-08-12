<script setup>
import { ref } from 'vue'

const links = [
  { label: 'Servicios', href: '#servicios', coord: 'Y-02' },
  { label: 'Flota', href: '#flota', coord: 'X-04' },
  { label: 'Misión', href: '#mision', coord: 'Y-08' },
]

const open = ref(false)

function closeMenu() {
  open.value = false
}
</script>

<template>
  <header class="navbar">
    <div class="navbar__inner">
      <a href="#top" class="navbar__brand" aria-label="Aeroestructura, inicio">
        <span class="navbar__mark" aria-hidden="true">
          <span class="navbar__mark-dot"></span>
        </span>
        <span class="heading-mono navbar__name">AERO<span>ESTRUCTURA</span></span>
      </a>

      <nav class="navbar__desktop" aria-label="Navegación principal">
        <a v-for="link in links" :key="link.href" :href="link.href" class="navbar__link">
          <span class="tag-mono navbar__coord">{{ link.coord }}</span>
          <span>{{ link.label }}</span>
        </a>
        <a href="#mision" class="navbar__cta">Solicitar despliegue</a>
      </nav>

      <button
        class="navbar__toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="mobile-navigation"
        aria-label="Abrir o cerrar menú"
        @click="open = !open"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>

    <nav v-if="open" id="mobile-navigation" class="navbar__mobile" aria-label="Navegación móvil">
      <a v-for="link in links" :key="link.href" :href="link.href" @click="closeMenu">
        <span class="tag-mono navbar__coord">{{ link.coord }}</span>{{ link.label }}
      </a>
      <a href="#mision" class="navbar__mobile-cta" @click="closeMenu">Solicitar despliegue</a>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  z-index: 50;
  top: 0;
  right: 0;
  left: 0;
  border-bottom: 1px solid rgb(45 55 72 / 60%);
  background: rgb(10 11 13 / 70%);
  backdrop-filter: blur(12px);
}

.navbar__inner {
  display: flex;
  max-width: 1500px;
  margin: 0 auto;
  padding: 1rem 1.25rem;
  align-items: center;
  justify-content: space-between;
}

.navbar__brand,
.navbar__link {
  display: flex;
  align-items: center;
}

.navbar__brand {
  gap: 0.75rem;
  color: #e2e8f0;
  text-decoration: none;
}

.navbar__mark {
  display: grid;
  width: 2rem;
  height: 2rem;
  border: 2px solid #ff5f1f;
  place-items: center;
}

.navbar__mark-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 999px;
  background: #ff5f1f;
}

.navbar__name {
  font-size: 0.875rem;
}

.navbar__name span,
.navbar__coord {
  color: #ff5f1f;
}

.navbar__desktop {
  display: none;
  align-items: center;
  gap: 2.5rem;
}

.navbar__link {
  gap: 0.5rem;
  color: rgb(226 232 240 / 80%);
  font-size: 0.875rem;
  text-decoration: none;
  transition: color 180ms ease;
}

.navbar__link:hover {
  color: #ff5f1f;
}

.navbar__coord {
  font-size: 0.625rem;
  opacity: 0.7;
}

.navbar__cta,
.navbar__mobile-cta {
  border: 1px solid #ff5f1f;
  color: #ff5f1f;
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  text-decoration: none;
  transition: color 180ms ease, background 180ms ease;
}

.navbar__cta {
  padding: 0.5rem 1.25rem;
}

.navbar__cta:hover {
  color: #0a0b0d;
  background: #ff5f1f;
}

.navbar__cta:focus-visible,
.navbar__toggle:focus-visible {
  outline: 2px solid #ff5f1f;
  outline-offset: 2px;
}

.navbar__toggle {
  display: flex;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0.5rem;
  border: 1px solid #2d3748;
  background: transparent;
  flex-direction: column;
  justify-content: center;
  gap: 0.25rem;
  cursor: pointer;
}

.navbar__toggle span {
  display: block;
  width: 1.25rem;
  height: 2px;
  background: #e2e8f0;
}

.navbar__toggle span:nth-child(2) {
  background: #ff5f1f;
}

.navbar__mobile {
  padding: 1rem 1.25rem;
  border-top: 1px solid #2d3748;
  background: #0a0b0d;
}

.navbar__mobile > a:not(.navbar__mobile-cta) {
  display: block;
  padding: 0.75rem 0;
  color: #e2e8f0;
  font-size: 0.875rem;
  text-decoration: none;
}

.navbar__mobile .navbar__coord {
  margin-right: 0.75rem;
}

.navbar__mobile-cta {
  display: block;
  margin-top: 0.75rem;
  padding: 0.75rem 1.25rem;
  text-align: center;
}

@media (min-width: 768px) {
  .navbar__inner {
    padding-right: 2.5rem;
    padding-left: 2.5rem;
  }

  .navbar__desktop {
    display: flex;
  }

  .navbar__toggle,
  .navbar__mobile {
    display: none;
  }
}
</style>
