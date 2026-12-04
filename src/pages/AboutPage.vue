<script setup>
import { computed } from 'vue'
import { img } from '../data/site.js'
import { content } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import CountUp from '../components/CountUp.vue'

const { locale, ui, tx, isEn, site } = useLocale()
const page = computed(() => content.pages.about[locale.value])
const path = isEn.value ? '/en/about' : '/about'

useSeo({
  title: page.value.title,
  description: page.value.description,
  path,
  image: 'about-hero.webp',
  crumbs: [{ name: page.value.h1, path }],
})
</script>

<template>
  <header class="page-hero">
    <div class="container">
      <p class="eyebrow">1999</p>
      <h1>{{ page.h1 }}</h1>
      <p>{{ page.leadTitle }}</p>
    </div>
  </header>

  <section class="section" style="padding-top: 0">
    <div class="container grid-2">
      <img v-reveal :src="img('about-hero.webp')" :alt="page.h1" width="1200" height="1200" loading="lazy" style="border-radius: var(--radius)" />
      <div v-reveal="80" class="grid-4">
        <div v-for="(s, i) in site.stats" :key="i" class="stat">
          <b><CountUp :to="s.to" />{{ s.suffix }}</b>
          <span>{{ tx(s.label) }}</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--soft">
    <div class="container">
      <h2 v-reveal>{{ page.journeyTitle }}</h2>
      <div class="grid-3" style="margin-top: 1.25rem">
        <article v-for="(j, i) in page.journey" :key="j.t" class="tile" v-reveal="i * 70">
          <h3>{{ j.t }}</h3>
          <p>{{ j.d }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2 v-reveal>{{ page.valuesTitle }}</h2>
      <div class="grid-4" style="margin-top: 1.25rem">
        <article v-for="(v, i) in page.values" :key="v.t" class="tile" v-reveal="i * 60">
          <h3>{{ v.t }}</h3>
          <p>{{ v.d }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section section--soft">
    <div class="container">
      <h2 v-reveal>{{ ui.producers }}</h2>
      <div class="partners" style="margin-top: 1.25rem" v-reveal>
        <div v-for="p in content.producers" :key="p.file" class="partners__item">
          <img :src="img(p.file)" :alt="p.name" width="160" height="80" loading="lazy" />
        </div>
      </div>
      <div style="margin-top: 2rem" v-reveal>
        <h2>{{ ui.retailers }}</h2>
        <div class="partners" style="margin-top: 1rem">
          <div v-for="p in content.retailPartners" :key="p.file" class="partners__item">
            <img :src="img(p.file)" :alt="p.name" width="160" height="80" loading="lazy" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
