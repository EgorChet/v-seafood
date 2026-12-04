<script setup>
import { computed } from 'vue'
import { img } from '../data/site.js'
import { content } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import LeadForm from '../components/LeadForm.vue'

const { locale, ui, isEn } = useLocale()
const page = computed(() => content.pages.cooperation[locale.value])
const path = isEn.value ? '/en/cooperation' : '/cooperation'

useSeo({
  title: page.value.title,
  description: page.value.description,
  path,
  image: 'coop-hero.webp',
  crumbs: [{ name: page.value.h1, path }],
})
</script>

<template>
  <header class="page-hero has-img vs-phero">
    <div class="page-hero__img" aria-hidden="true"><img :src="img('photos/production.webp')" alt="" width="1600" height="900" fetchpriority="high" /></div>
    <div class="container">
      <p class="eyebrow">B2B</p>
      <h1>{{ page.h1 }}</h1>
      <p>{{ page.hero }}</p>
      <a class="btn js-primary-cta" href="#offer">{{ ui.ctaLead }}</a>
    </div>
  </header>

  <section class="section" style="padding-top: 0">
    <div class="container grid-4">
      <article v-for="(u, i) in page.usps" :key="u.t" class="tile" v-reveal="i * 60">
        <h3>{{ u.t }}</h3>
        <p>{{ u.d }}</p>
      </article>
    </div>
  </section>

  <section class="section section--soft">
    <div class="container grid-2">
      <img v-reveal :src="img('coop-hero.webp')" :alt="page.h1" width="1200" height="800" loading="lazy" style="border-radius: var(--radius)" />
      <div v-reveal="80">
        <h2>{{ page.whyTitle }}</h2>
        <LeadForm id="price" :source="'cooperation-price'" :title="page.formTitle" with-email />
      </div>
    </div>
  </section>

  <section id="offer" class="section">
    <div class="container" style="max-width: 720px" v-reveal>
      <LeadForm :source="'cooperation-offer'" :title="page.offerTitle" with-email with-city with-type with-message />
    </div>
  </section>
</template>
