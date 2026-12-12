<script setup>
import { computed, ref } from 'vue'
import { img } from '../data/site.js'
import { content, productsFor } from '../data/content.js'
import { brandVisuals, brandsIntro, fishCards } from '../data/visuals.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import { aboutContent } from '../data/about.js'
import JourneySlider from '../components/JourneySlider.vue'
import LeadForm from '../components/LeadForm.vue'
import ProductCard from '../components/ProductCard.vue'

const { locale, ui, tx, isEn } = useLocale()
const page = computed(() => content.pages.products[locale.value])
const path = isEn.value ? '/en/products' : '/products'
const brands = Object.values(content.brands)
const brandTo = (b) => (isEn.value ? `/en/products/${b.slugEn}` : `/products/${b.slug}`)
const fish = computed(() => fishCards[locale.value])
const about = computed(() => aboutContent[locale.value])
const accentFirst = (t) => { const w = t.split(' '); return { a: w[0], b: w.slice(1).join(' ') } }
const accentLast = (t) => { const w = t.split(' '); return { a: w.slice(0, -1).join(' '), b: w[w.length - 1] } }
const L = (ru, en) => (isEn.value ? en : ru)

const filter = ref('all')
const catalog = computed(() => brands.flatMap((b) => productsFor(b.slug).map((p) => ({ p, b }))))
const shown = computed(() => (filter.value === 'all' ? catalog.value : catalog.value.filter((x) => x.b.slug === filter.value)))
const count = (slug) => catalog.value.filter((x) => x.b.slug === slug).length

useSeo({ title: page.value.title, description: page.value.description, path, crumbs: [{ name: page.value.h1, path }] })
</script>

<template>
  <header class="vs-ph">
    <img class="vs-ph__bg" :src="img('career/hero.webp')" alt="" width="1920" height="600" fetchpriority="high" />
    <span class="vs-ph__shade" />
    <div class="container vs-wide"><h1>{{ page.h1 }}</h1></div>
  </header>

  <section class="section vs-cintro">
    <div class="container vs-wide vs-cintro__in" v-reveal>
      <h2>{{ accentLast(tx(brandsIntro.title)).a }} <span class="accent">{{ accentLast(tx(brandsIntro.title)).b }}</span></h2>
      <p>{{ tx(brandsIntro.text) }}</p>
    </div>
  </section>

  <section id="catalog" class="section vs-catalog">
    <div class="container vs-wide">
      <h2 class="vs-catalog__h" v-reveal>{{ L('Весь', 'Full') }} <span class="accent">{{ L('каталог', 'catalogue') }}</span></h2>
      <div class="vs-chips" role="group" :aria-label="L('Фильтр по бренду', 'Filter by brand')">
        <button type="button" :aria-pressed="filter === 'all'" @click="filter = 'all'">{{ L('Все', 'All') }} <small>{{ catalog.length }}</small></button>
        <button v-for="b in brands" :key="b.slug" type="button" :aria-pressed="filter === b.slug" @click="filter = b.slug">{{ tx(b.name) }} <small>{{ count(b.slug) }}</small></button>
      </div>
      <div class="vs-cgrid">
        <ProductCard v-for="x in shown" :key="x.b.slug + x.p.name + x.p.weight" :p="x.p" :brand-name="tx(x.b.name)" />
      </div>
    </div>
  </section>

  <section v-for="b in brands" :key="b.slug" class="vs-band vs-pband">
    <img class="vs-band__bg" :src="img(brandVisuals[b.slug].bg)" :style="{ objectPosition: brandVisuals[b.slug].pos }" :alt="tx(b.name)" width="1600" height="900" loading="lazy" />
    <span class="vs-band__shade" :style="{ backgroundImage: brandVisuals[b.slug].shade }" />
    <div class="container vs-band__in" v-reveal>
      <img class="vs-pband__logo" :src="img(b.logo)" :alt="tx(b.name)" width="160" height="120" loading="lazy" />
      <h2><span class="accent">{{ accentFirst(tx(brandsIntro.bands[b.slug].title)).a }}</span> {{ accentFirst(tx(brandsIntro.bands[b.slug].title)).b }}</h2>
      <p class="vs-band__text">{{ tx(brandsIntro.bands[b.slug].text) }}</p>
      <router-link class="btn btn--sm" :to="brandTo(b)">{{ ui.ctaProducts }}</router-link>
    </div>
  </section>

  <section class="section vs-journey">
    <div class="container vs-wide">
      <h2 v-reveal>{{ about.journeyTitle.split(' ')[0] }} <span class="accent">{{ about.journeyTitle.split(' ').slice(1, 3).join(' ') }}</span> {{ about.journeyTitle.split(' ').slice(3).join(' ') }}</h2>
      <JourneySlider :slides="about.slides" />
    </div>
  </section>

  <section class="section vs-fish">
    <div class="container vs-wide">
      <h2 class="vs-fish__h" v-reveal><span class="accent">{{ page.fishTypesTitle.split(' ')[0] }}</span> {{ page.fishTypesTitle.split(' ').slice(1).join(' ') }}</h2>
      <div class="vs-fishgrid">
        <article v-for="(f, i) in fish" :key="f.name" class="vs-fc" v-reveal="(i % 2) * 80">
          <div class="vs-fc__head"><h3>{{ f.name }}</h3><img class="vs-fc__whole" :src="img(f.whole)" :alt="f.name" width="600" height="260" loading="lazy" /></div>
          <div class="vs-fc__body">
            <dl>
              <div><dt>{{ L('Вкус', 'Taste') }}</dt><dd>{{ f.taste }}</dd></div>
              <div><dt>{{ L('Цвет', 'Color') }}</dt><dd>{{ f.color }}</dd></div>
              <div><dt>{{ L('Структура', 'Structure') }}</dt><dd>{{ f.structure }}</dd></div>
            </dl>
            <div class="vs-fc__cutbox"><img class="vs-fc__cut" :src="img(f.cut)" :alt="f.name" width="300" height="300" loading="lazy" /></div>
          </div>
        </article>
      </div>
    </div>
  </section>
  <section id="lead" class="section section--dark">
    <div class="container" style="max-width: 640px" v-reveal>
      <LeadForm source="products" :title="ui.ctaPrice" with-email with-city />
    </div>
  </section>
</template>
