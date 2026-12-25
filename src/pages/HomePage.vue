<script setup>
import { onMounted, ref, computed } from 'vue'
import { img, video } from '../data/site.js'
import { content, productsFor } from '../data/content.js'
import { brandVisuals, qualityTiles, featured } from '../data/visuals.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import CountUp from '../components/CountUp.vue'
import LogoMarquee from '../components/LogoMarquee.vue'
import LeadForm from '../components/LeadForm.vue'
import ProductCard from '../components/ProductCard.vue'

const { locale, ui, tx, isEn, site } = useLocale()
const page = computed(() => content.pages.home[locale.value])
const path = isEn.value ? '/en/' : '/'

useSeo({ title: page.value.title, description: page.value.description, path, image: 'og-cover.webp' })

const showVideo = ref(false)
const videoSrc = ref('')
const videoReady = ref(false)
onMounted(() => {
  // Видео стартует после загрузки; на телефоне — через 0,6 с после загрузки и не при экономии трафика или отключённой анимации
  if (navigator.connection && navigator.connection.saveData) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return // остаётся постер
  const mobile = window.matchMedia('(max-width: 768px)').matches
  let started = false
  const start = () => { if (!started) { started = true; videoSrc.value = video(mobile ? 'hero-mobile.mp4' : 'hero.mp4'); showVideo.value = true } }
  const arm = () => setTimeout(start, mobile ? 600 : 300)
  if (document.readyState === 'complete') arm()
  else window.addEventListener('load', arm, { once: true })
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
const brandTo = (b) => (isEn.value ? `/en/products/${b.slugEn}` : `/products/${b.slug}`)
const feat = computed(() =>
  featured
    .map((f) => {
      const p = content.products.find((x) => x.brand === f.brand && x.name === f.name && x.weight === f.weight)
      return p && { p, brand: content.brands[f.brand] }
    })
    .filter(Boolean),
)
const L = (ru, en) => (isEn.value ? en : ru)
// чипы в блоке «О компании» ведут в соответствующий раздел каталога
const chipTo = ['/products/all?type=fish', '/products/all?type=caviar', '/products/korsakov', '/products'].map((p) => (isEn.value ? '/en' : '') + p)
</script>

<template>
  <section class="hero">
    <div class="hero__media">
      <picture>
        <source media="(max-width: 768px)" :srcset="img('hero-poster-mobile.webp')" />
        <img :src="img('hero-poster.webp')" alt="" width="1600" height="900" fetchpriority="high" />
      </picture>
      <video v-if="showVideo" :class="{ on: videoReady }" :src="videoSrc" autoplay muted loop playsinline preload="auto" @playing="videoReady = true" />
    </div>
    <div class="hero__shade" aria-hidden="true" />
    <div class="hero__content container">
            <h1>
        <template v-for="(p, i) in h1parts" :key="i"><span :class="{ accent: p.a }">{{ p.t }}</span></template>
      </h1>
      <div class="hero__cta">
        <router-link class="btn js-primary-cta" :to="isEn ? '/en/contacts#lead' : '/contacts#lead'">{{ ui.ctaLead }}</router-link>
        <router-link class="btn btn--ghost" :to="isEn ? '/en/products' : '/products'">{{ ui.ctaProducts }}</router-link>
      </div>
      <ul class="hero__brands" :aria-label="L('Бренды', 'Brands')">
        <li v-for="b in brands" :key="b.slug"><router-link :to="brandTo(b)" :style="{ background: brandVisuals[b.slug].logoBg }"><img :src="img(b.logo)" :alt="tx(b.name)" width="120" height="90" loading="lazy" /></router-link></li>
      </ul>
    </div>
  </section>

  <section class="section vs-about">
    <div class="container vs-about__grid">
      <div v-reveal class="vs-about__text">
        <p class="eyebrow">{{ ui.ctaAbout }}</p>
        <h2>{{ page.aboutTitle }}</h2>
        <p>{{ page.aboutText }}</p>
        <div class="chips"><router-link v-for="(c, i) in page.chips" :key="c" class="chip" :to="chipTo[i]">{{ c }}</router-link></div>
        <router-link class="btn btn--dark" :to="isEn ? '/en/about' : '/about'">{{ ui.ctaAbout }}</router-link>
      </div>
      <div v-reveal="100" class="vs-collage" aria-hidden="true">
        <img class="vs-collage__a" :src="img('photos/caviar-spoon.webp')" alt="" width="600" height="340" loading="lazy" />
        <img class="vs-collage__b" :src="img('photos/sunset-v.webp')" alt="" width="450" height="610" loading="lazy" />
        <img class="vs-collage__c" :src="img('products/v_fish1-min.webp')" alt="" width="520" height="460" loading="lazy" />
        <span class="vs-collage__tag">{{ page.tasteTitle }}</span>
      </div>
    </div>
    <div class="container vs-stats">
      <div v-for="(s, i) in site.stats" :key="i" class="vs-stat" v-reveal="i * 60">
        <b><CountUp :to="s.to" :suffix="s.suffix" :plain="s.plain" /></b>
        <span>{{ tx(s.label) }}</span>
      </div>
    </div>
  </section>

  <section class="section vs-brands">
    <div class="container">
      <div class="vs-head" v-reveal>
        <p class="eyebrow">{{ ui.ctaProducts }}</p>
        <h2>{{ L('Наши бренды', 'Our brands') }}</h2>
      </div>
      <div class="vs-bento">
        <router-link v-for="(b, i) in brands" :key="b.slug" :to="brandTo(b)" class="vs-brand" :class="`vs-brand--${i}`" v-reveal="i * 80">
          <img class="vs-brand__bg" :src="img(brandVisuals[b.slug].bg)" :alt="tx(b.name)" width="1400" height="788" loading="lazy" />
          <span class="vs-brand__shade" />
          <span class="vs-brand__logo" :style="{ background: brandVisuals[b.slug].logoBg }"><img :src="img(b.logo)" :alt="tx(b.name)" width="160" height="120" loading="lazy" /></span>
          <span class="vs-brand__body">
            <small>{{ tx(brandVisuals[b.slug].tag) }}</small>
            <strong>{{ tx(b.title) }}</strong>
            <em>{{ tx(b.blurb) }}</em>
            <span class="vs-brand__go">{{ tx(brandVisuals[b.slug].cta) }} →</span>
          </span>
        </router-link>
      </div>
    </div>
  </section>

  <section class="section vs-catalog">
    <div class="container">
      <div class="vs-head vs-head--row" v-reveal>
        <div>
          <p class="eyebrow">{{ L('Каталог', 'Catalogue') }}</p>
          <h2>{{ L('Хиты ассортимента', 'Bestsellers') }}</h2>
        </div>
        <router-link class="btn btn--dark" :to="isEn ? '/en/products/all' : '/products/all'">{{ L('Весь каталог', 'Full catalogue') }} →</router-link>
      </div>
    </div>
    <div class="vs-rail" v-reveal>
      <div class="vs-rail__track">
        <div v-for="f in feat" :key="f.p.name + f.p.weight" class="vs-rail__item">
          <ProductCard :p="f.p" :brand-name="tx(f.brand.name)" :to="brandTo(f.brand)" />
        </div>
      </div>
    </div>
  </section>

  <section class="section section--dark vs-quality">
    <div class="container">
      <div class="vs-head" v-reveal>
        <p class="eyebrow">{{ L('Качество', 'Quality') }}</p>
        <h2>{{ page.qualityTitle }}</h2>
        <p>{{ page.qualityText }}</p>
      </div>
      <div class="vs-qgrid">
        <figure v-for="(q, i) in qualityTiles" :key="i" class="vs-q" :class="`vs-q--${i}`" v-reveal="i * 70">
          <img :src="img(q.img)" :alt="tx(q.t)" width="1200" height="680" loading="lazy" />
          <figcaption>
            <strong>{{ tx(q.t) }}</strong>
            <span>{{ tx(q.d) }}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="section vs-partners vs-hpart">
    <div class="container vs-wide">
      <h2 v-reveal>{{ L('Наши', 'Our') }} <span class="accent">{{ L('партнеры', 'partners') }}</span></h2>
      <h3 class="vs-partners__h">{{ ui.retailers }}</h3>
      <p>{{ L('Наша продукция представлена практически во всех федеральных сетях по всей России.', 'Our products are available in nearly all federal retail chains across Russia.') }}</p>
    </div>
    <LogoMarquee :items="content.retailPartners" :height="64" />
  </section>

  <section id="lead" class="section vs-cta">
    <img class="vs-cta__bg" :src="img('photos/caviar-dark.webp')" alt="" width="1600" height="900" loading="lazy" />
    <div class="container vs-cta__grid">
      <div v-reveal class="vs-cta__text">
        <p class="eyebrow">{{ L('Сотрудничество', 'Partnership') }}</p>
        <h2>{{ L('Рыба и икра оптом от производителя', 'Fish and caviar wholesale from the producer') }}</h2>
        <p>{{ L('Предоставим каталог с продукцией, актуальными ценами и коммерческим предложением.', 'We will send the catalogue with products, current prices and a commercial offer.') }}</p>
        <a class="vs-cta__phone" :href="`tel:${site.phones.sales[0].href}`">{{ isEn ? site.phones.sales[0].intl : site.phones.sales[0].label }}</a>
      </div>
      <div v-reveal="100" class="vs-cta__form"><LeadForm :source="'home'" :title="ui.ctaLead" with-city with-email /></div>
    </div>
  </section>
</template>

<style scoped>
.hero__media video { position: absolute; inset: 0; }
</style>
