<template>
  <footer class="footer">
    <div class="footer__inner">
      <div class="footer__main">
        <div>
          <a href="#top" class="footer__brand" aria-label="Aeroestructura, volver al inicio">
            <span class="footer__mark" aria-hidden="true"><span></span></span>
            <span class="heading-mono footer__name">AERO<span>ESTRUCTURA</span></span>
          </a>
          <p class="footer__description">
            Inteligencia aérea de alta resolución para el sector de la construcción.
            Precisión ortogonal, datos en tiempo real.
          </p>
        </div>

        <div class="footer__links">
          <div>
            <p class="tag-mono footer__title">Navegación</p>
            <ul>
              <li><a href="#servicios">Servicios</a></li>
              <li><a href="#flota">Flota</a></li>
              <li><a href="#mision">Solicitar despliegue</a></li>
            </ul>
          </div>
          <div>
            <p class="tag-mono footer__title">Legal</p>
            <ul>
              <li><a href="#" @click.prevent>Privacidad</a></li>
              <li><a href="#" @click.prevent>Términos</a></li>
              <li><a href="#" @click.prevent>Cookies</a></li>
            </ul>
          </div>
          <div>
            <p class="tag-mono footer__title">Contacto</p>
            <ul class="footer__contact">
              <li><a href="mailto:mision@aeroestructura.io">mision@aeroestructura.io</a></li>
              <li><a href="tel:+34600000000">+34 600 000 000</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer__bottom">
        <p class="tag-mono">© 2026 AEROESTRUCTURA · TODOS LOS DERECHOS RESERVADOS</p>
        <p class="tag-mono footer__coords">COORDS 40.4168°N · 3.7038°W · ALT 120M</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  border-top: 1px solid #2d3748;
  background: #0a0b0d;
}

.footer__inner {
  max-width: 1500px;
  margin: 0 auto;
  padding: 3rem 1.25rem;
}

.footer__main {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.footer__brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #e2e8f0;
  text-decoration: none;
}

.footer__mark {
  display: grid;
  width: 2rem;
  height: 2rem;
  border: 2px solid #ff5f1f;
  place-items: center;
}

.footer__mark span {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: #ff5f1f;
}

.footer__name { font-size: 0.875rem; }
.footer__name span { color: #ff5f1f; }

.footer__description {
  max-width: 20rem;
  margin-top: 1rem;
  color: rgb(226 232 240 / 55%);
  font-size: 0.75rem;
  line-height: 1.6;
}

.footer__links {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2.5rem;
}

.footer__title {
  color: #e2e8f0;
  font-size: 0.68rem;
  text-transform: uppercase;
}

.footer ul {
  margin: 1rem 0 0;
  padding: 0;
  color: rgb(226 232 240 / 70%);
  font-size: 0.875rem;
  list-style: none;
}

.footer li + li { margin-top: 0.5rem; }

.footer a {
  color: inherit;
  text-decoration: none;
  transition: color 180ms ease;
}

.footer a:hover,
.footer a:focus-visible {
  color: #ff5f1f;
}

.footer__contact {
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
  font-size: 0.75rem !important;
}

.footer__bottom {
  display: flex;
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid #2d3748;
  flex-direction: column;
  gap: 0.75rem;
  color: rgb(226 232 240 / 55%);
  font-size: 0.625rem;
}

.footer__coords { color: rgb(255 95 31 / 70%); }

@media (min-width: 640px) {
  .footer__links { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (min-width: 768px) {
  .footer__inner { padding-right: 2.5rem; padding-left: 2.5rem; }
  .footer__main { flex-direction: row; align-items: flex-start; justify-content: space-between; }
  .footer__bottom { flex-direction: row; align-items: center; justify-content: space-between; }
}
</style>
