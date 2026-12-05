<script setup>
import { computed } from 'vue'
import { img } from '../data/site.js'
import { content } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'

const { locale, ui, tx, isEn } = useLocale()
const page = computed(() => content.pages.products[locale.value])
const path = isEn.value ? '/en/products' : '/products'
const brands = Object.values(content.brands)

useSeo({
  title: page.value.title,
  description: page.value.description,
  path,
  crumbs: [{ name: page.value.h1, path }],
})
</script>

<template>
  <header class="page-hero">
    <div class="container">
      <p class="eyebrow">{{ ui.ctaProducts }}</p>
      <h1>{{ page.h1 }}</h1>
      <p>{{ page.brandsTitle }}</p>
    </div>
  </header>

  <section class="section" style="padding-top: 0">
    <div class="container grid-3">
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
  </section>

  <section class="section section--soft">
    <div class="container">
      <h2 v-reveal>{{ page.fishTypesTitle }}</h2>
      <div class="grid-4 fish-types" style="margin-top: 1.25rem">
        <article v-for="(f, i) in page.fishTypes" :key="f.name" class="tile tile--fish" v-reveal="i * 60">
          <div v-if="f.image" class="tile--fish__img">
            <img :src="img(f.image)" :alt="f.name" width="480" height="360" loading="lazy" />
          </div>
          <div class="tile--fish__body">
            <h3>{{ f.name }}</h3>
            <p>
              <strong>{{ isEn ? 'Taste' : 'Вкус' }}:</strong> {{ f.taste }}<br />
              <strong>{{ isEn ? 'Color' : 'Цвет' }}:</strong> {{ f.color }}<br />
              <strong>{{ isEn ? 'Structure' : 'Структура' }}:</strong> {{ f.structure }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
