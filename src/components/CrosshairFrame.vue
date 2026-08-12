<script setup>
import { computed } from 'vue'

const props = defineProps({
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['md', 'lg'].includes(value),
  },
})

const sizeClass = computed(() => `crosshair-frame--${props.size}`)
</script>

<template>
  <div class="crosshair-frame" :class="sizeClass" aria-hidden="true">
    <span class="crosshair-frame__corner crosshair-frame__corner--tl"></span>
    <span class="crosshair-frame__corner crosshair-frame__corner--tr"></span>
    <span class="crosshair-frame__corner crosshair-frame__corner--bl"></span>
    <span class="crosshair-frame__corner crosshair-frame__corner--br"></span>
  </div>
</template>

<style scoped>
.crosshair-frame {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.crosshair-frame__corner {
  position: absolute;
  border-color: #ff5f1f;
  animation: corner-pulse 2.4s ease-in-out infinite;
}

.crosshair-frame--md .crosshair-frame__corner {
  width: 1.25rem;
  height: 1.25rem;
}

.crosshair-frame--lg .crosshair-frame__corner {
  width: 1.75rem;
  height: 1.75rem;
}

.crosshair-frame__corner--tl {
  top: 0;
  left: 0;
  border-top-width: 2px;
  border-left-width: 2px;
  border-top-style: solid;
  border-left-style: solid;
}

.crosshair-frame__corner--tr {
  top: 0;
  right: 0;
  border-top-width: 2px;
  border-right-width: 2px;
  border-top-style: solid;
  border-right-style: solid;
}

.crosshair-frame__corner--bl {
  bottom: 0;
  left: 0;
  border-bottom-width: 2px;
  border-left-width: 2px;
  border-bottom-style: solid;
  border-left-style: solid;
}

.crosshair-frame__corner--br {
  right: 0;
  bottom: 0;
  border-right-width: 2px;
  border-bottom-width: 2px;
  border-right-style: solid;
  border-bottom-style: solid;
}

@keyframes corner-pulse {
  0%, 100% { opacity: 0.65; }
  50% { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .crosshair-frame__corner { animation: none; }
}
</style>
