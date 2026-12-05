<script setup>
import { onMounted, ref, computed } from 'vue'
import { img, video } from '../data/site.js'
import { content } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import CountUp from '../components/CountUp.vue'
import LeadForm from '../components/LeadForm.vue'

const { locale, ui, tx, isEn, site } = useLocale()
const page = computed(() => content.pages.home[locale.value])
const path = isEn.value ? '/en/' : '/'

useSeo({
  title: page.value.title,
  description: page.value.description,
  path,
  image: 'og-cover.webp',
})

const showVideo = ref(false)
onMounted(() => {
  // Mobile LCP: keep static poster only. Desktop: defer video until idle after load.
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const isNarrow = window.matchMedia('(max-width: 768px)').matches
  if (prefersReduced || isNarrow) return
  const start = () => {
    const kick = () => (showVideo.value = true)
    if ('requestIdleCallback' in window) requestIdleCallback(kick, { timeout: 2500 })
    else setTimeout(kick, 1800)
  }
  if (document.readyState === 'complete') start()
  else window.addEventListener('load', start, { once: true })
})

function accentH1(text, accent) {
  if (!accent || !text.includes(accent)) return [{ t: text, a: false }]
  const i = text.indexOf(accent)
  return [
    { t: text.slice(0, i), a: false },
    { t: accent, a: true },
    { t: text.slice(i + accent.length), a: false },
  ]
}

const h1parts = computed(() => accentH1(page.value.h1, page.value.h1Accent))
const brands = Object.values(content.brands)
</script>

<template>
  <section class="hero">
    <div class="hero__media">
      <img
        :src="img('hero-poster.webp')"
        alt=""
        width="1280"
        height="853"
        fetchpriority="high"
        decoding="async"
      />
      <video
        v-if="showVideo"
        autoplay
        muted
        loop
        playsinline
        preload="none"
        poster="/img/hero-poster.webp"
      >
        <source :src="video('hero.mp4')" type="video/mp4" />
      </video>
    </div>
    <div class="hero__shade" aria-hidden="true" />
    <div class="hero__content container">
      <p class="eyebrow">{{ site.founded }} · {{ tx(site.tagline) }}</p>
      <h1>
        <template v-for="(p, i) in h1parts" :key="i">
          <span :class="{ accent: p.a }">{{ p.t }}</span>
        </template>
      </h1>
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.25rem">
        <router-link class="btn js-primary-cta" :to="isEn ? '/en/contacts#lead' : '/contacts#lead'">{{ ui.ctaLead }}</router-link>
        <router-link class="btn btn--ghost" :to="isEn ? '/en/products' : '/products'">{{ ui.ctaProducts }}</router-link>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container grid-2">
      <div v-reveal>
        <p class="eyebrow">{{ ui.ctaAbout }}</p>
        <h2>{{ page.aboutTitle }}</h2>
        <p>{{ page.aboutText }}</p>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 1rem 0 1.5rem">
          <span v-for="c in page.chips" :key="c" class="tile" style="padding: 0.45rem 0.8rem; font-size: 0.88rem">{{ c }}</span>
        </div>
        <router-link class="btn btn--ghost" :to="isEn ? '/en/about' : '/about'">{{ ui.ctaAbout }}</router-link>
      </div>
      <div v-reveal="80">
        <img :src="img('home-about.webp')" :alt="page.aboutTitle" width="1200" height="800" loading="lazy" style="border-radius: var(--radius)" />
      </div>
    </div>
  </section>

  <section class="section" style="padding-top: 0">
    <div class="container">
      <div class="grid-4" style="margin-bottom: 2rem">
        <div v-for="(s, i) in site.stats" :key="i" class="stat" v-reveal="i * 60">
          <b><CountUp :to="s.to" />{{ s.suffix }}</b>
          <span>{{ tx(s.label) }}</span>
        </div>
      </div>
      <div class="grid-3">
        <router-link
          v-for="(b, i) in brands"
          :key="b.slug"
          class="card"
          :to="isEn ? `/en/products/${b.slugEn}` : `/products/${b.slug}`"
          v-reveal="i * 80"
        >
          <div class="card__media">
            <img :src="img(b.cover)" :alt="tx(b.name)" width="800" height="500" loading="lazy" />
          </div>
          <div class="card__body">
            <img :src="img(b.logo)" :alt="tx(b.name)" width="120" height="90" loading="lazy" style="height: 48px; width: auto; margin-bottom: 0.75rem" />
            <h3>{{ tx(b.title) }}</h3>
            <p>{{ tx(b.blurb) }}</p>
            <span class="accent">{{ ui.ctaMore }} →</span>
          </div>
        </router-link>
      </div>
    </div>
  </section>

  <section class="section section--soft">
    <div class="container grid-2">
      <div v-reveal>
        <p class="eyebrow">Quality</p>
        <h2>{{ page.qualityTitle }}</h2>
        <p>{{ page.qualityText }}</p>
        <ul style="padding-left: 1.1rem; color: var(--ink-dim)">
          <li v-for="q in content.qualityPoints[locale]" :key="q" style="margin-bottom: 0.55rem">{{ q }}</li>
        </ul>
      </div>
      <div v-reveal="100">
        <img :src="img('home-taste.webp')" :alt="page.tasteTitle" width="1200" height="1200" loading="lazy" style="border-radius: var(--radius)" />
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div v-reveal style="margin-bottom: 1.5rem">
        <p class="eyebrow">{{ ui.partners }}</p>
        <h2>{{ ui.retailers }}</h2>
      </div>
      <div class="partners" v-reveal>
        <div v-for="p in content.retailPartners" :key="p.file" class="partners__item">
          <img :src="img(p.file)" :alt="p.name" width="160" height="80" loading="lazy" />
        </div>
      </div>
    </div>
  </section>

  <section id="lead" class="section section--soft">
    <div class="container" style="max-width: 640px" v-reveal>
      <LeadForm :source="'home'" :title="ui.ctaLead" with-city with-email />
    </div>
  </section>
</template>

<style scoped>
.hero__media video {
  position: absolute;
  inset: 0;
}
</style>
