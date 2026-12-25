<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import manropeCyr from '@fontsource-variable/manrope/files/manrope-cyrillic-wght-normal.woff2?url'
import manropeLat from '@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2?url'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import AppUpdateBanner from './components/AppUpdateBanner.vue'
import { useLocale } from './composables/useLocale.js'
import { startLate } from './composables/useLate.js'
import { useRequest, restoreRequest } from './composables/useRequest.js'

const bar = ref(null)
const route = useRoute()
const { ui, isEn } = useLocale()

// заранее грузим только шрифт первого экрана; кириллица английским страницам не нужна
useHead({
  link: computed(() => (isEn.value ? [manropeLat] : [manropeCyr, manropeLat]).map((href) => ({
    rel: 'preload', as: 'font', type: 'font/woff2', href, crossorigin: 'anonymous',
  }))),
})

const { count } = useRequest()
const isCareer = computed(() => /\/career\/?$/.test(route.path))
/** нижняя плашка: собранная заявка → отклик на вакансию → общее предложение */
const cta = computed(() => {
  const p = isEn.value ? '/en' : ''
  if (count.value) return { to: `${p}/contacts#lead`, text: isEn.value ? `Send request: ${count.value} item${count.value > 1 ? 's' : ''}` : `Отправить заявку · позиций: ${count.value}` }
  if (isCareer.value) return { to: `${p}/career#lead`, text: ui.value.ctaApply }
  return { to: `${p}/contacts#lead`, text: ui.value.floatCta }
})

const barHidden = ref(true) // до первой проверки скрыта, чтобы не мелькать поверх кнопок первого экрана
const CTA_SEL = 'main .lead, main .cta-band, main .js-primary-cta, main .vs-badge, .site-footer'
let io = null
const visible = new Set()
const watchCta = () => {
  io?.disconnect()
  visible.clear()
  if (typeof IntersectionObserver === 'undefined') { barHidden.value = false; return }
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)
      barHidden.value = visible.size > 0
    },
    /* Hide early so the bar never sits on top of primary CTAs / lead forms */
    { rootMargin: '0px 0px 140px 0px', threshold: 0 },
  )
  document.querySelectorAll(CTA_SEL).forEach((el) => io.observe(el))
}
watch(
  () => route.fullPath,
  () => nextTick(() => setTimeout(watchCta, 350)),
)
/** Фокус в начало контента. tabindex живёт, только пока фокус там: постоянный ловил бы любой щелчок по тексту,
 *  и следующий Tab уводил бы к началу страницы. pointerdown снимает его раньше, чем щелчок передаст фокус. */
const focusMain = () => {
  const el = document.getElementById('main')
  if (!el) return
  const off = () => {
    el.removeEventListener('blur', off)
    document.removeEventListener('pointerdown', off, true)
    el.removeAttribute('tabindex')
  }
  el.tabIndex = -1
  el.focus({ preventScroll: true })
  el.addEventListener('blur', off)
  document.addEventListener('pointerdown', off, true)
}
// новая страница: чтобы Tab и скринридер не оставались на старой ссылке
watch(
  () => route.path,
  () => nextTick(focusMain),
  { flush: 'post' },
)

let raf = 0
const onScroll = () => {
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    const y = window.scrollY
    document.documentElement.style.setProperty('--scroll', y)
    const max = document.documentElement.scrollHeight - window.innerHeight
    if (bar.value) bar.value.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`
  })
}

const SEL = '.card, .tile, .product'
const move = (e) => {
  const el = e.target.closest?.(SEL)
  if (!el) return
  const r = el.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width
  const py = (e.clientY - r.top) / r.height
  el.style.setProperty('--rx', `${((px - 0.5) * 6).toFixed(2)}deg`)
  el.style.setProperty('--ry', `${((0.5 - py) * 6).toFixed(2)}deg`)
}
const leave = (e) => {
  const el = e.target.closest?.(SEL)
  if (!el || el.contains(e.relatedTarget)) return
  el.style.setProperty('--rx', '0deg')
  el.style.setProperty('--ry', '0deg')
}

onMounted(() => {
  restoreRequest()
  startLate()
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  setTimeout(watchCta, 350)
  const fine =
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (fine) {
    document.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerout', leave, { passive: true })
  }
})
onBeforeUnmount(() => {
  io?.disconnect()
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <a class="skip" href="#main" @click="focusMain">{{ isEn ? 'Skip to content' : 'К содержимому' }}</a>
  <div class="progress" ref="bar" aria-hidden="true" />
  <SiteHeader />
  <main id="main">
    <!-- key: у каждой страницы свой заголовок, canonical и язык, поэтому при смене адреса страница создаётся заново -->
    <router-view v-slot="{ Component, route: r }"><component :is="Component" :key="r.path" /></router-view>
  </main>
  <SiteFooter />
  <AppUpdateBanner />
  <div class="float-cta" :class="{ 'is-hidden': barHidden || /\/thanks/.test(route.path), 'has-items': count }">
    <router-link class="float-cta__inner js-float-cta" :to="cta.to">
      <span>{{ cta.text }}</span>
      <span aria-hidden="true">→</span>
    </router-link>
  </div>
</template>
