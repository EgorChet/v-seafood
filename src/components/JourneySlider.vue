<script setup>
import { ref } from 'vue'
import { img } from '../data/site.js'
import { useLocale } from '../composables/useLocale.js'
const { isEn } = useLocale()
const props = defineProps({ slides: { type: Array, required: true } })
const slide = ref(0)
const go = (d) => { slide.value = (slide.value + d + props.slides.length) % props.slides.length }
const dragX = ref(0)
const dragging = ref(false)
let sx = 0, sy = 0, axis = ''
const onStart = (e) => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; axis = ''; dragging.value = true; dragX.value = 0 }
const onMove = (e) => {
  if (!dragging.value) return
  const t = e.touches[0], dx = t.clientX - sx, dy = t.clientY - sy
  if (!axis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
  if (axis === 'x') dragX.value = dx
}
const onEnd = () => {
  if (axis === 'x' && Math.abs(dragX.value) > 50) go(dragX.value < 0 ? 1 : -1)
  dragX.value = 0; dragging.value = false; axis = ''
}
const num = (i) => String(i + 1).padStart(2, '0')
</script>
<template>
  <div>
    <div class="vs-slider" v-reveal @touchstart.passive="onStart" @touchmove.passive="onMove" @touchend="onEnd" @touchcancel="onEnd">
      <div class="vs-slider__track" :class="{ drag: dragging && dragX }" :style="{ transform: `translateX(calc(-${slide * 100}% + ${dragX}px))` }">
        <article v-for="(s, i) in slides" :key="s.t" class="vs-slide" :aria-hidden="i !== slide">
          <div class="vs-slide__text"><h3>{{ s.t }}</h3><p>{{ s.d }}</p></div>
          <img :src="img(s.img)" :alt="s.t" width="600" height="600" loading="lazy" />
        </article>
      </div>
      <div class="vs-slider__bar"><span aria-live="polite">{{ num(slide) }}</span><i><b :style="{ width: ((slide + 1) / slides.length) * 100 + '%' }" /></i><span>{{ num(slides.length - 1) }}</span>
        <div class="vs-slider__nav">
          <button type="button" :aria-label="isEn ? 'Previous slide' : 'Предыдущий слайд'" @click="go(-1)">←</button>
          <button type="button" :aria-label="isEn ? 'Next slide' : 'Следующий слайд'" @click="go(1)">→</button>
        </div>
      </div>
    </div>
  </div>
</template>
