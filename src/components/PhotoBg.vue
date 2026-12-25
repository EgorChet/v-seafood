<script setup>
import { img } from '../data/site.js'
// Фоновое фото: на телефоне в вертикальном положении грузится готовый кадр «…-m.webp» (scripts/mobile-crops.mjs)
defineOptions({ inheritAttrs: false })
const props = defineProps({ src: { type: String, required: true } })
const crop = props.src.replace(/\.webp$/, '-m.webp')
</script>

<template>
  <picture class="photo-bg">
    <source media="(max-width: 719px) and (max-aspect-ratio: 3/4)" :srcset="img(crop)" />
    <img v-bind="$attrs" :src="img(src)" />
  </picture>
</template>
