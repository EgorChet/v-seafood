<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { img } from '../data/site.js'
import { content, productsFor, t } from '../data/content.js'
import { brandSections, brandStory, brandVisuals } from '../data/visuals.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import LeadForm from '../components/LeadForm.vue'
import ProductCard from '../components/ProductCard.vue'

const route = useRoute()
const { locale, ui, tx, isEn } = useLocale()

const brand = computed(() => {
  const key = route.params.brand
  return content.brands[key] || Object.values(content.brands).find((b) => b.slug === key || b.slugEn === key) || content.brands.avacha
})
const items = computed(() => productsFor(brand.value.slug))
const sections = computed(() => brandSections(brand.value.slug, items.value, locale.value))
const story = computed(() => brandStory[brand.value.slug])
const vis = computed(() => brandVisuals[brand.value.slug])
const path = computed(() => (isEn.value ? `/en/products/${brand.value.slugEn}` : `/products/${brand.value.slug}`))
const L = (ru, en) => (isEn.value ? en : ru)
const isKors = computed(() => brand.value.slug === 'korsakov')
const bandTitle = (s) => (isKors.value ? tx(story.value.bandTitle) : s.title)
const bandText = (s) => (isKors.value ? tx(story.value.intro) : s.text)

useSeo({
  title: `${t(brand.value.name, locale.value)} — ${isEn.value ? 'Victoria' : 'Виктория'}`,
  description: t(brand.value.blurb, locale.value),
  path: path.value,
  image: brand.value.cover,
  crumbs: [
    { name: content.pages.products[locale.value].h1, path: isEn.value ? '/en/products' : '/products' },
    { name: t(brand.value.name, locale.value), path: path.value },
  ],
})
</script>

<template>
  <header class="vs-bhero">
    <img class="vs-bhero__bg" :src="img(vis.bg)" :alt="tx(brand.name)" width="1600" height="900" fetchpriority="high" />
    <span class="vs-bhero__shade" />
    <div class="container vs-bhero__in">
      <img class="vs-bhero__logo" :style="{ background: vis.logoBg }" :src="img(brand.logo)" :alt="tx(brand.name)" width="160" height="120" />
      <p class="eyebrow">{{ tx(vis.tag) }}</p>
      <h1>{{ tx(story.h1).split(' ').slice(0, -1).join(' ') }} <span class="accent">{{ tx(story.h1).split(' ').slice(-1)[0] }}</span></h1>
      <p class="vs-bhero__lead">{{ tx(brand.blurb) }}</p>
      <div class="hero__cta">
        <a class="btn js-primary-cta" href="#lead">{{ ui.ctaOffer }}</a>
        <a class="btn btn--ghost" href="#catalog">{{ L('Смотреть линейку', 'View the range') }}</a>
      </div>
      <ul class="vs-bhero__facts">
        <li><b>{{ items.length }}</b> {{ L('позиций', 'products') }}</li>
        <li v-for="s in sections" :key="s.id"><a :href="`#${s.id}`">{{ s.title }}</a></li>
      </ul>
    </div>
  </header>

  <section class="section vs-intro">
    <div class="container vs-split" v-reveal>
      <div>
        <p class="eyebrow">{{ tx(brand.name) }}</p>
        <h2>{{ tx(story.introTitle) }}</h2>
        <p>{{ isKors ? sections[0].text : tx(story.intro) }}</p>
        <dl v-if="isKors && sections[0].facts" class="vs-facts">
          <div v-for="f in sections[0].facts" :key="f.k"><dt>{{ f.k }}</dt><dd>{{ f.v }}</dd></div>
        </dl>
        <div v-if="brand.slug === 'krasnoe-zoloto'" class="vs-producers">
          <h3>{{ L('Наши поставщики сырья на Камчатке', 'Our raw material suppliers in Kamchatka') }}</h3>
          <div class="partners">
            <div v-for="p in content.producers" :key="p.file" class="partners__item"><img :src="img(p.file)" :alt="p.name" width="160" height="80" loading="lazy" /></div>
          </div>
        </div>
      </div>
      <figure class="vs-intro__pic"><img :src="img(story.infoImg)" :alt="tx(brand.name)" width="900" height="600" loading="lazy" /></figure>
    </div>
  </section>

  <template v-for="(s, si) in sections" :key="s.id">
    <section :id="s.id" class="vs-band">
      <img class="vs-band__bg" :src="img(s.img)" :alt="s.title" width="1600" height="900" loading="lazy" />
      <span class="vs-band__shade" />
      <div class="container vs-band__in" v-reveal>
        <p class="eyebrow">{{ L('Линейка продукции', 'Product line') }}</p>
        <h2><span class="accent">{{ bandTitle(s).split(' ')[0] }}</span> {{ bandTitle(s).split(' ').slice(1).join(' ') }}</h2>
        <p class="vs-band__text">{{ bandText(s) }}</p>
        <a class="btn" href="#lead">{{ ui.ctaPrice }}</a>
      </div>
    </section>
    <section class="section vs-lineup">
      <div v-if="si === 0" id="catalog" class="vs-anchor" />
      <div class="container">
        <div class="vs-pgrid vs-pgrid--top">
          <ProductCard v-for="(p, i) in s.items" :key="p.name + p.weight" :p="p" v-reveal="(i % 4) * 50" />
        </div>
      </div>
    </section>
  </template>

  <section id="lead" class="section section--dark vs-formband">
    <img class="vs-formband__bg" :src="img('photos/price-bg.webp')" alt="" width="1920" height="849" loading="lazy" />
    <div class="container" style="max-width: 640px; position: relative" v-reveal>
      <LeadForm :source="`brand-${brand.slug}`" :title="L('Получите актуальный прайс-лист и каталог', 'Get the current price list and catalogue')" with-email with-city />
    </div>
  </section>
</template>
