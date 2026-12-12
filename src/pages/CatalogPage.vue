<script setup>
import { computed, ref } from 'vue'
import { img } from '../data/site.js'
import { content, productsFor } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import LeadForm from '../components/LeadForm.vue'
import ProductCard from '../components/ProductCard.vue'

const { locale, ui, tx, isEn } = useLocale()
const L = (ru, en) => (isEn.value ? en : ru)
const page = computed(() => content.pages.products[locale.value])
const brands = Object.values(content.brands)
const path = isEn.value ? '/en/products/all' : '/products/all'
const productsTo = isEn.value ? '/en/products' : '/products'
const filter = ref('all')
const catalog = computed(() => brands.flatMap((b) => productsFor(b.slug).map((p) => ({ p, b }))))
const shown = computed(() => (filter.value === 'all' ? catalog.value : catalog.value.filter((x) => x.b.slug === filter.value)))
const count = (slug) => catalog.value.filter((x) => x.b.slug === slug).length

useSeo({
  title: `${L('Весь каталог', 'Full catalogue')} — ${page.value.h1}`,
  description: page.value.description,
  path,
  crumbs: [{ name: page.value.h1, path: productsTo }, { name: L('Весь каталог', 'Full catalogue'), path }],
})
</script>

<template>
  <header class="vs-ph">
    <img class="vs-ph__bg" :src="img('career/hero.webp')" alt="" width="1920" height="600" fetchpriority="high" />
    <span class="vs-ph__shade" />
    <div class="container vs-wide"><h1>{{ L('Весь каталог', 'Full catalogue') }}</h1></div>
  </header>

  <section class="section vs-catalog">
    <div class="container vs-wide">
      <router-link class="vs-back" :to="productsTo">← {{ page.h1 }}</router-link>
      <div class="vs-chips" role="group" :aria-label="L('Фильтр по бренду', 'Filter by brand')">
        <button type="button" :aria-pressed="filter === 'all'" @click="filter = 'all'">{{ L('Все', 'All') }} <small>{{ catalog.length }}</small></button>
        <button v-for="b in brands" :key="b.slug" type="button" :aria-pressed="filter === b.slug" @click="filter = b.slug">{{ tx(b.name) }} <small>{{ count(b.slug) }}</small></button>
      </div>
      <div class="vs-cgrid">
        <ProductCard v-for="x in shown" :key="x.b.slug + x.p.name + x.p.weight" :p="x.p" :brand-name="tx(x.b.name)" />
      </div>
    </div>
  </section>

  <section id="lead" class="section section--dark">
    <div class="container" style="max-width: 640px" v-reveal>
      <LeadForm source="catalog" :title="ui.ctaPrice" with-email with-city />
    </div>
  </section>
</template>
