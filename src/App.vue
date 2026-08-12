<script setup>
import Navbar from './components/Navbar.vue'
import Services from './components/Services.vue'
import SiteFooter from './components/SiteFooter.vue'
import Fleet from './components/Fleet.vue'
import Contact from './components/Contact.vue'
import Hero from './components/Hero.vue'
</script>

<template>
  <div class="site-shell">
    <Navbar />

    <main>
      <Hero />
      <Services />
      <Fleet />
      <Contact />
    </main>
    <SiteFooter />
  </div>
</template>
