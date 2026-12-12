<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { img } from '../data/site.js'
const props = defineProps({ items: { type: Array, required: true }, height: { type: Number, default: 64 }, speed: { type: Number, default: 34 } })
const list = computed(() => [...props.items, ...props.items])
const el = ref(null)
let raf = 0, last = 0, pos = 0, paused = false, visible = false, timer = 0, ownScroll = false, hover = false, down = false

const tick = (t) => {
  raf = requestAnimationFrame(tick)
  const dt = Math.min(64, t - (last || t)); last = t
  const e = el.value
  if (!e || !visible || paused || hover || down) return
  const half = e.scrollWidth / 2
  pos += (props.speed * dt) / 1000
  if (pos >= half) pos -= half
  ownScroll = true
  e.scrollLeft = pos
}
const hold = () => { paused = true; clearTimeout(timer) }
const release = (ms = 1800) => { clearTimeout(timer); timer = setTimeout(() => { pos = el.value ? el.value.scrollLeft : 0; paused = false }, ms) }
const onScroll = () => {
  const e = el.value
  if (ownScroll) { ownScroll = false; return }
  // manual scroll: keep the loop seamless in both directions and resume a bit later
  const half = e.scrollWidth / 2
  if (e.scrollLeft >= half) { ownScroll = true; e.scrollLeft -= half }
  else if (e.scrollLeft <= 0) { ownScroll = true; e.scrollLeft += half }
  pos = e.scrollLeft
  hold(); if (!down) release()
}
const onDown = () => { down = true; hold() }
const onUp = () => { down = false; release() }
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) pos = el.value.scrollLeft }, { rootMargin: '100px' })
  io.observe(el.value); el._io = io
  raf = requestAnimationFrame(tick)
})
onBeforeUnmount(() => { cancelAnimationFrame(raf); clearTimeout(timer); el.value?._io?.disconnect() })
</script>

<template>
  <div
    ref="el"
    class="vs-marquee"
    @scroll.passive="onScroll"
    @touchstart.passive="onDown"
    @touchend.passive="onUp"
    @touchcancel.passive="onUp"
    @pointerenter="(e) => { if (e.pointerType === 'mouse') hover = true }"
    @pointerleave="(e) => { if (e.pointerType === 'mouse') hover = false }"
  >
    <div class="vs-marquee__track">
      <img v-for="(p, i) in list" :key="i" :src="img(p.file)" :alt="p.name" :height="height" loading="lazy" :style="{ height: height + 'px' }" :aria-hidden="i >= items.length ? 'true' : null" />
    </div>
  </div>
</template>
