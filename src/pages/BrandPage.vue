<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { img } from '../data/site.js'
import { content, productsFor, t } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import LeadForm from '../components/LeadForm.vue'

const route = useRoute()
const { locale, ui, tx, isEn } = useLocale()

const brand = computed(() => {
  const key = route.params.brand
  return (
    content.brands[key] ||
    Object.values(content.brands).find((b) => b.slug === key || b.slugEn === key) ||
    content.brands.avacha
  )
})
const items = computed(() => productsFor(brand.value.slug))
const path = computed(() => (isEn.value ? `/en/products/${brand.value.slugEn}` : `/products/${brand.value.slug}`))
const productsIndexPath = computed(() => (isEn.value ? '/en/products' : '/products'))

useSeo({
  title: `${t(brand.value.name, locale.value)} — ${isEn.value ? 'Victoria' : 'Виктория'}`,
  description: t(brand.value.blurb, locale.value),
  path: path.value,
  image: brand.value.cover,
  crumbs: [
    { name: content.pages.products[locale.value].h1, path: productsIndexPath.value },
    { name: t(brand.value.name, locale.value), path: path.value },
  ],
})
</script>

<template>
  <header class="page-hero page-hero--brand has-img">
    <div class="page-hero__img" aria-hidden="true">
      <img :src="img(brand.cover)" alt="" width="1600" height="900" fetchpriority="high" />
    </div>
    <div class="page-hero__shade" aria-hidden="true" />
    <div class="container page-hero__brand-inner">
      <img
        class="page-hero__logo"
        :src="img(brand.logo)"
        :alt="tx(brand.name)"
        width="200"
        height="150"
        fetchpriority="high"
      />
      <h1>{{ tx(brand.title) }}</h1>
      <p class="page-hero__lead">{{ tx(brand.blurb) }}</p>
      <router-link class="btn js-primary-cta" :to="isEn ? '/en/contacts#lead' : '/contacts#lead'">{{ ui.ctaOffer }}</router-link>
    </div>
  </header>

  <section class="section" style="padding-top: 0">
    <div class="container">
      <div class="product-grid">
        <article v-for="(p, i) in items" :key="p.name + p.weight" class="product" v-reveal="(i % 8) * 40">
          <div v-if="p.image" class="product__img">
            <img :src="img(p.image)" :alt="p.name" width="400" height="400" loading="lazy" />
          </div>
          <div class="product__body">
            <h3>{{ p.name }}</h3>
            <div class="product__meta">{{ p.weight }}</div>
            <p style="font-size: 0.85rem; margin: 0.4rem 0 0">{{ p.details }}</p>
          </div>
        </article>
      </div>
      <p v-if="!items.length" class="muted">{{ isEn ? 'Catalogue is being updated.' : 'Каталог обновляется.' }}</p>
    </div>
  </section>

  <section id="lead" class="section section--soft">
    <div class="container" style="max-width: 640px" v-reveal>
      <LeadForm :source="`brand-${brand.slug}`" :title="ui.ctaPrice" with-email with-city />
    </div>
  </section>
</template>