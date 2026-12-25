<script setup>
import { ref, onMounted } from 'vue'

// Число «набегает» от нуля, когда блок попадает в экран.
// В пререндере и без JS сразу показано итоговое значение.
const props = defineProps({
  to: { type: Number, required: true },
  suffix: { type: String, default: '' },
  duration: { type: Number, default: 2200 },
  plain: Boolean,
})

// plain — без разделителя тысяч (год основания)
const fmt = (n) => (props.plain ? String(Math.round(n)) : Math.round(n).toLocaleString('ru-RU'))
const shown = ref(fmt(props.to))
const el = ref(null)

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const from = props.plain ? props.to - 60 : 0
  shown.value = fmt(from)
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => {
        const p = Math.min((t - t0) / props.duration, 1)
        const eased = 1 - Math.pow(1 - p, 4)
        shown.value = fmt(from + (props.to - from) * eased)
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    },
    { threshold: 0.4 },
  )
  io.observe(el.value)
})
</script>

<template>
  <span ref="el" class="count" role="img" :aria-label="`${fmt(to)}${suffix}`"><span aria-hidden="true">{{ shown }}</span><em v-if="suffix" aria-hidden="true">{{ suffix }}</em></span>
</template>

<style>
.count { font-variant-numeric: tabular-nums; }
</style>
