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
const h1p = computed(() => {
  const h = tx(story.value.h1), n = tx(brand.value.name), i = h.indexOf(n)
  if (i < 0) { const w = h.split(' '); return { pre: w.slice(0, -1).join(' ') + ' ', name: w[w.length - 1], post: '' } }
  return { pre: h.slice(0, i), name: n, post: h.slice(i + n.length) }
})
const isKors = computed(() => brand.value.slug === 'korsakov')
const esc = (t) => t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])
const accentLast = (t) => { const w = t.split(' '); return `${esc(w.slice(0, -1).join(' '))} <span class="accent">${esc(w[w.length - 1])}</span>` }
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
  <div :class="`brand-${brand.slug}`">
  <header class="vs-bhero">
    <img class="vs-bhero__bg" :src="img(vis.bg)" :style="{ '--pos': vis.pos, '--pos-m': vis.posM }" :alt="tx(brand.name)" width="1600" height="900" fetchpriority="high" />
    <span class="vs-bhero__shade" :style="{ backgroundImage: vis.shade }" />
    <span class="vs-bhero__top" />
    <div class="container vs-bhero__in">
      <h1>{{ h1p.pre }}<span class="accent">{{ h1p.name }}</span>{{ h1p.post }}</h1>
      <div class="hero__cta">
        <a class="btn js-primary-cta" href="#lead">{{ ui.ctaOffer }}</a>
        <a class="btn btn--ghost" href="#catalog">{{ L('Смотреть линейку', 'View the range') }}</a>
      </div>
    </div>
  </header>

  <section class="section vs-intro">
    <div class="container vs-split" v-reveal>
      <div>
        <p class="eyebrow">{{ tx(brand.name) }}</p>
        <h2>{{ tx(story.introTitle) }}</h2>
        <p v-for="(t, ti) in (isKors ? sections[0].text : tx(story.intro)).split('\n\n')" :key="ti">{{ t }}</p>
      </div>
      <figure class="vs-intro__pic vs-intro__pic--free">
        <img :src="img(tx(story.infoImg))" :alt="tx(story.introTitle)" width="640" :height="brand.slug === 'krasnoe-zoloto' ? 578 : 593" loading="lazy" />
        <!-- текст с картинки: на телефоне он нечитаемо мелкий, на компьютере нужен скринридерам -->
        <dl class="vs-intro__facts"><div v-for="f in story.facts" :key="f.k.en"><dt>{{ tx(f.k) }}</dt><dd>{{ tx(f.v) }}</dd></div></dl>
      </figure>
    </div>
  </section>

  <template v-for="(s, si) in sections" :key="s.id">
    <section :id="s.id" class="vs-band vs-band--flat">
      <img class="vs-band__bg" :src="img(s.img)" :alt="s.title" width="1600" height="900" loading="lazy" />
      <span class="vs-band__shade" />
      <div class="container vs-band__in" v-reveal>
        <h2><span class="accent">{{ bandTitle(s).split(' ')[0] }}</span> {{ bandTitle(s).split(' ').slice(1).join(' ') }}</h2>
        <p class="vs-band__text">{{ bandText(s) }}</p>
      </div>
    </section>
    <section class="section vs-lineup vs-lineup--titled">
      <div v-if="si === 0" id="catalog" class="vs-anchor" />
      <div class="container">
        <template v-for="(g, gi) in (s.groups || [{ title: L('Линейка продукции', 'Product line'), items: s.items }])" :key="gi">
          <h3 v-if="g.title" class="vs-gtitle" v-reveal><span v-html="accentLast(g.title)" /></h3>
          <div class="vs-pgrid" :class="{ 'vs-pgrid--top': !g.title }">
            <ProductCard v-for="(p, i) in g.items" :key="p.name + p.weight + p.details" :p="p" v-reveal="(i % 4) * 50" />
          </div>
        </template>
      </div>
    </section>
  </template>

  <section id="lead" class="section section--dark vs-formband vs-cprice">
    <img class="vs-formband__bg" :src="img('coop/price-bg.webp')" alt="" width="1920" height="700" loading="lazy" />
    <div class="container vs-wide vs-cprice__in">
      <div v-reveal>
        <h2><span class="accent">{{ L('Получите', 'Get the') }}</span> {{ L('актуальный прайс-лист и каталог', 'current price list and catalogue') }}</h2>
        <p>{{ L('Предоставим каталог с продукцией, актуальными ценами и коммерческим предложением.', 'We will provide a catalogue with products, current prices and a commercial offer.') }}</p>
        <LeadForm :source="`brand-${brand.slug}`" title="" with-email with-city />
      </div>
      <img class="vs-cprice__cover" :src="img('coop/price-cover.webp')" alt="" width="300" height="410" loading="lazy" />
    </div>
  </section>
  </div>
</template>
