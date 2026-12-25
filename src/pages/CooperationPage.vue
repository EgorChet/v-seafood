<script setup>
import { computed } from 'vue'
import { img } from '../data/site.js'
import { content } from '../data/content.js'
import { coopContent } from '../data/coop.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import LeadForm from '../components/LeadForm.vue'
import LineIcon from '../components/LineIcon.vue'
import VideoPoster from '../components/VideoPoster.vue'
import PhotoBg from '../components/PhotoBg.vue'

const { locale, isEn } = useLocale()
const page = computed(() => content.pages.cooperation[locale.value])
const c = computed(() => coopContent[locale.value])
const path = isEn.value ? '/en/cooperation' : '/cooperation'
const accentLast = (t) => { const w = t.split(' '); return { a: w.slice(0, -1).join(' '), b: w[w.length - 1] } }
const accentFirst = (t) => { const w = t.split(' '); return { a: w[0], b: w.slice(1).join(' ') } }

useSeo({
  title: page.value.title,
  description: page.value.description,
  path,
  image: 'coop-hero.webp',
  crumbs: [{ name: page.value.h1, path }],
})
</script>

<template>
  <header class="vs-bhero vs-chero">
    <PhotoBg class="vs-bhero__bg" src="photos/avacha-hero.webp" alt="" width="1920" height="1080" fetchpriority="high" />
    <span class="vs-bhero__shade" style="background-image: linear-gradient(90deg, rgba(14, 22, 30, 0.9) 35%, rgba(14, 22, 30, 0.45) 75%)" />
    <span class="vs-bhero__top" />
    <div class="container vs-bhero__in vs-chero__in">
      <h1><span class="accent">{{ c.h1[0] }}</span><br />{{ c.h1[1] }}</h1>
      <p class="vs-chero__lead">{{ c.lead }}</p>
      <ul class="vs-usps">
        <li v-for="u in c.usps" :key="u.t"><LineIcon :name="u.i" /><span>{{ u.t }}</span></li>
      </ul>
      <a class="vs-badge" href="#offer" :aria-label="c.badgeShort">
        <svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="vsc" d="M100 100 m-80 0 a80 80 0 1 1 160 0 a80 80 0 1 1 -160 0" /></defs><text><textPath href="#vsc" startOffset="0" textLength="500" lengthAdjust="spacing">{{ c.badge.trim() }}</textPath></text></svg>
        <span>{{ c.badgeShort }}</span>
      </a>
    </div>
  </header>

  <section class="section vs-cprod">
    <div class="container vs-wide">
      <h2 v-reveal>{{ accentFirst(c.productsTitle).a }} <span class="accent">{{ accentFirst(c.productsTitle).b }}</span></h2>
      <div class="vs-cprod__grid">
        <article v-for="(p, i) in c.products" :key="p.t" class="vs-cprod__card" v-reveal="i * 60">
          <span class="vs-cprod__tag">{{ c.inStock }}</span>
          <img :src="img(p.img)" :alt="p.t" width="400" height="300" loading="lazy" />
          <h3>{{ p.t }}</h3>
          <p>{{ p.d }}</p>
          <a class="btn btn--sm" href="#price">{{ c.getPrice }}</a>
        </article>
      </div>
    </div>
  </section>

  <section id="price" class="section section--dark vs-formband vs-cprice">
    <PhotoBg class="vs-formband__bg" src="coop/price-bg.webp" alt="" width="1920" height="700" loading="lazy" />
    <div class="container vs-wide vs-cprice__in">
      <div v-reveal>
        <h2><span class="accent">{{ accentFirst(c.priceTitle).a }}</span> {{ accentFirst(c.priceTitle).b }}</h2>
        <p>{{ c.priceText }}</p>
        <LeadForm source="cooperation-price" title="" with-email />
      </div>
      <img class="vs-cprice__cover" :src="img('coop/price-cover.webp')" alt="" width="576" height="794" loading="lazy" />
    </div>
  </section>

  <section class="section vs-cabout">
    <div class="container vs-wide vs-cabout__in">
      <div v-reveal>
        <h2>{{ accentLast(c.aboutTitle).a }} <span class="accent">{{ accentLast(c.aboutTitle).b }}</span></h2>
        <p v-for="t in c.aboutText" :key="t">{{ t }}</p>
      </div>
      <VideoPoster v-reveal="80" :label="c.play" />
    </div>
  </section>

  <section class="vs-leaders vs-cwhy">
    <img class="vs-leaders__bg" :src="img('coop/why-bg.webp')" alt="" width="1920" height="700" loading="lazy" />
    <span class="vs-leaders__shade" />
    <div class="container vs-wide vs-leaders__in">
      <h2 v-reveal>{{ c.whyTitle.split(' ').slice(0, -3).join(' ') }} <span class="accent">{{ c.whyTitle.split(' ').slice(-3).join(' ') }}</span></h2>
      <div class="vs-why">
        <article v-for="w in c.why" :key="w.t" v-reveal><LineIcon :name="w.i" /><h3>{{ w.t }}</h3><p>{{ w.d }}</p></article>
      </div>
    </div>
  </section>

  <section id="offer" class="section vs-ccta">
    <div class="container vs-wide vs-ccta__in">
      <div v-reveal>
        <h2><span class="accent">{{ accentFirst(c.offerTitle).a }}</span> {{ accentFirst(c.offerTitle).b }}</h2>
        <p v-for="t in c.offerText" :key="t">{{ t }}</p>
        <p class="vs-ccta__slogan">{{ c.offerSlogan }}</p>
      </div>
      <div class="vs-ccta__form" v-reveal="80">
        <LeadForm source="cooperation-offer" :title="c.formTitle" :text="c.formText" with-email with-city with-type with-message />
      </div>
    </div>
  </section>
</template>
