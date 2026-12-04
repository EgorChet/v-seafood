<script setup>
import { ref } from 'vue'
import { img } from '../data/site.js'
const props = defineProps({ slides: { type: Array, required: true } })
const slide = ref(0)
const go = (d) => { slide.value = (slide.value + d + props.slides.length) % props.slides.length }
const num = (i) => String(i + 1).padStart(2, '0')
</script>
<template>
  <div>
    <div class="vs-slider" v-reveal>
      <div class="vs-slider__track" :style="{ transform: `translateX(-${slide * 100}%)` }">
        <article v-for="(s, i) in slides" :key="s.t" class="vs-slide" :aria-hidden="i !== slide">
          <div class="vs-slide__text"><h3>{{ s.t }}</h3><p>{{ s.d }}</p></div>
          <img :src="img(s.img)" :alt="s.t" width="600" height="600" loading="lazy" />
        </article>
      </div>
      <div class="vs-slider__bar"><span>{{ num(slide) }}</span><i><b :style="{ width: ((slide + 1) / slides.length) * 100 + '%' }" /></i><span>{{ num(slides.length - 1) }}</span></div>
    </div>
    <div class="vs-slider__nav">
      <button type="button" aria-label="←" @click="go(-1)">←</button>
      <button type="button" aria-label="→" @click="go(1)">→</button>
    </div>
  </div>
</template>
