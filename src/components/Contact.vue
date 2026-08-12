<script setup>
import { reactive, ref } from 'vue'
import { createLead } from '../api/leads.js'

const services = ['Fotogrametría 3D', 'Inspección Térmica', 'Seguimiento de Obra', 'Topografía Aérea', 'Otro']
const initialForm = () => ({ nombre: '', empresa: '', email: '', telefono: '', servicio: services[0], mensaje: '' })
const contactDetails = [
  { label: 'Operaciones', value: '+34 600 000 000', href: 'tel:+34600000000' },
  { label: 'Email táctico', value: 'mision@aeroestructura.io', href: 'mailto:mision@aeroestructura.io' },
  { label: 'Zona de servicio', value: 'Península · Baleares · Canarias' },
]

const status = ref('idle')
const storedLocally = ref(false)
const form = reactive(initialForm())

async function submit() {
  status.value = 'sending'
  try {
    const result = await createLead({ ...form })
    storedLocally.value = !result.remote
    status.value = 'ok'
    Object.assign(form, initialForm())
  } catch {
    status.value = 'error'
  }
}

function reset() {
  status.value = 'idle'
  storedLocally.value = false
}
</script>

<template>
  <section id="mision" class="contact">
    <div class="contact__blueprint"></div>
    <div class="contact__inner">
      <div class="contact__layout">
        <div>
          <p class="tag-mono contact__eyebrow">// Portal de misión</p>
          <h2 class="heading-mono">Solicitar<br />despliegue</h2>
          <p class="contact__intro">
            Describe los parámetros de tu obra y el objetivo de la misión. Recibirás un briefing
            técnico con presupuesto, ventanas de vuelo y entregables en menos de 24h.
          </p>

          <div class="contact__details">
            <div v-for="detail in contactDetails" :key="detail.label">
              <p class="tag-mono contact__detail-label">{{ detail.label }}</p>
              <a v-if="detail.href" :href="detail.href">{{ detail.value }}</a>
              <p v-else>{{ detail.value }}</p>
            </div>
          </div>
        </div>

        <div class="contact__panel">
          <p class="tag-mono contact__form-code">FORM-A1 · COORDS 04:08</p>

          <div v-if="status === 'ok'" class="contact__success" role="status">
            <div class="contact__success-icon">✓</div>
            <h3 class="heading-mono">Misión registrada</h3>
            <p v-if="storedLocally">
              La solicitud quedó guardada en este dispositivo. Se transmitirá cuando se conecte el endpoint de operaciones.
            </p>
            <p v-else>
              Hemos recibido tus parámetros. Nuestro equipo de operaciones te contactará con el briefing técnico.
            </p>
            <button type="button" class="contact__secondary" @click="reset">Nueva solicitud</button>
          </div>

          <form v-else class="contact__form" @submit.prevent="submit">
            <div class="contact__row">
              <div class="contact__field">
                <label for="nombre" class="tag-mono">Nombre del operador <span>*</span></label>
                <input id="nombre" v-model.trim="form.nombre" name="nombre" required placeholder="Nombre y apellidos" />
              </div>
              <div class="contact__field">
                <label for="empresa" class="tag-mono">Empresa / promotora</label>
                <input id="empresa" v-model.trim="form.empresa" name="empresa" placeholder="Razón social" />
              </div>
            </div>

            <div class="contact__row">
              <div class="contact__field">
                <label for="email" class="tag-mono">Email <span>*</span></label>
                <input id="email" v-model.trim="form.email" name="email" type="email" required placeholder="operador@empresa.com" />
              </div>
              <div class="contact__field">
                <label for="telefono" class="tag-mono">Teléfono</label>
                <input id="telefono" v-model.trim="form.telefono" name="telefono" type="tel" placeholder="+34 600 000 000" />
              </div>
            </div>

            <div class="contact__field">
              <label for="servicio" class="tag-mono">Tipo de misión <span>*</span></label>
              <select id="servicio" v-model="form.servicio" name="servicio" required>
                <option v-for="service in services" :key="service" :value="service">{{ service }}</option>
              </select>
            </div>

            <div class="contact__field">
              <label for="mensaje" class="tag-mono">Parámetros de la misión</label>
              <textarea id="mensaje" v-model.trim="form.mensaje" name="mensaje" rows="4" placeholder="Ubicación, extensión, plazo y objetivo del vuelo…"></textarea>
            </div>

            <p v-if="status === 'error'" class="contact__error" role="alert">
              No se pudo registrar la misión. Reinténtalo en unos segundos.
            </p>

            <button class="contact__submit" type="submit" :disabled="status === 'sending'">
              <span>{{ status === 'sending' ? 'Transmitiendo…' : 'Solicitar despliegue' }}</span>
              <span v-if="status !== 'sending'" class="contact__arrow">→</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact { position: relative; overflow: hidden; border-top: 1px solid #2d3748; background: #0a0b0d; scroll-margin-top: 4rem; }
.contact__blueprint { position: absolute; inset: 0; opacity: 0.2; pointer-events: none; background-image: linear-gradient(rgb(255 95 31 / 8%) 1px, transparent 1px), linear-gradient(90deg, rgb(255 95 31 / 8%) 1px, transparent 1px); background-size: 40px 40px; }
.contact__inner { position: relative; max-width: 1500px; margin: 0 auto; padding: 5rem 1.25rem; }
.contact__layout { display: grid; gap: 3rem; }
.contact__eyebrow { color: #ff5f1f; font-size: 0.75rem; }
.contact h2 { margin-top: 0.75rem; color: #e2e8f0; font-size: clamp(1.875rem, 5vw, 3rem); line-height: 1.08; }
.contact__intro { max-width: 28rem; margin-top: 1.5rem; color: rgb(226 232 240 / 70%); font-size: 0.875rem; line-height: 1.7; }
.contact__details { margin-top: 2.5rem; padding-left: 1.5rem; border-left: 1px solid #2d3748; }
.contact__details > div + div { margin-top: 1.25rem; }
.contact__detail-label { color: rgb(226 232 240 / 50%); font-size: 0.65rem; }
.contact__details a, .contact__details > div > p:last-child { display: block; margin-top: 0.25rem; color: #e2e8f0; font-family: 'SFMono-Regular', Consolas, monospace; font-size: 0.875rem; text-decoration: none; }
.contact__details a:hover { color: #ff5f1f; }
.contact__panel { position: relative; padding: 1.5rem; border: 1px solid #2d3748; background: rgb(12 14 18 / 60%); }
.contact__form-code { position: absolute; top: 1rem; left: 1rem; color: rgb(255 95 31 / 70%); font-size: 0.625rem; }
.contact__form { margin-top: 2rem; }
.contact__form > * + * { margin-top: 1.75rem; }
.contact__row { display: grid; gap: 1.75rem; }
.contact__field label { display: block; color: rgb(226 232 240 / 60%); font-size: 0.65rem; }
.contact__field label span { color: #ff5f1f; }
.contact__field input, .contact__field select, .contact__field textarea { display: block; width: 100%; margin-top: 0.75rem; padding: 0.75rem 0; border: 0; border-bottom: 1px solid #2d3748; border-radius: 0; outline: none; background: transparent; color: #e2e8f0; font-family: 'SFMono-Regular', Consolas, monospace; font-size: 0.875rem; }
.contact__field textarea { resize: none; }
.contact__field option { background: #0a0b0d; color: #e2e8f0; }
.contact__field input::placeholder, .contact__field textarea::placeholder { color: rgb(226 232 240 / 30%); }
.contact__field input:focus, .contact__field select:focus, .contact__field textarea:focus { border-color: #ff5f1f; }
.contact__field input:focus-visible, .contact__field select:focus-visible, .contact__field textarea:focus-visible { outline: 2px solid #ff5f1f; outline-offset: 2px; }
.contact__error { padding: 0.75rem 1rem; border: 1px solid rgb(255 95 31 / 50%); background: rgb(255 95 31 / 10%); color: #ff5f1f; font-size: 0.75rem; }
.contact__submit, .contact__secondary { border: 1px solid #ff5f1f; font-size: 0.75rem; letter-spacing: 0.25em; text-transform: uppercase; cursor: pointer; transition: 180ms ease; }
.contact__submit { display: flex; width: 100%; padding: 1rem 1.75rem; align-items: center; justify-content: center; gap: 0.75rem; background: #ff5f1f; color: #0a0b0d; }
.contact__submit:hover { box-shadow: 0 0 30px rgb(255 95 31 / 50%); }
.contact__submit:disabled { opacity: 0.6; cursor: wait; }
.contact__arrow { transition: transform 180ms ease; }
.contact__submit:hover .contact__arrow { transform: translateX(0.25rem); }
.contact__success { display: flex; min-height: 420px; padding-top: 2rem; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.contact__success-icon { display: grid; width: 4rem; height: 4rem; border: 2px solid #ff5f1f; color: #ff5f1f; font-size: 1.5rem; place-items: center; }
.contact__success h3 { margin-top: 1.5rem; color: #e2e8f0; font-size: 1.5rem; }
.contact__success p { max-width: 24rem; margin-top: 0.75rem; color: rgb(226 232 240 / 70%); font-size: 0.875rem; }
.contact__secondary { margin-top: 2rem; padding: 0.75rem 1.5rem; background: transparent; color: #ff5f1f; }
.contact__secondary:hover { background: #ff5f1f; color: #0a0b0d; }
@media (min-width: 768px) { .contact__inner { padding: 7rem 2.5rem; } .contact__panel { padding: 2.5rem; } .contact__row { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1024px) { .contact__layout { grid-template-columns: 1fr 1.2fr; gap: 5rem; } }
</style>
