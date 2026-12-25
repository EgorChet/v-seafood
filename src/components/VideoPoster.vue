<script setup>
import { nextTick, ref } from 'vue'
import { img, video } from '../data/site.js'
defineProps({ label: { type: String, default: '' } })
const playing = ref(false)
const player = ref(null)
const play = async () => { playing.value = true; await nextTick(); player.value?.focus() }
</script>
<template>
  <div class="vs-video">
    <video v-if="playing" ref="player" :src="video('victoria.mp4')" :poster="img('about/video-poster.webp')" controls autoplay playsinline />
    <button v-else type="button" :aria-label="label" @click="play">
      <img :src="img('about/video-poster.webp')" alt="" width="900" height="600" loading="lazy" />
      <span class="vs-video__btn"><i /></span>
    </button>
  </div>
</template>
