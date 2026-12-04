<script setup>
import { computed } from 'vue'
import { img } from '../data/site.js'
import { content } from '../data/content.js'
import { brandVisuals, fishCards } from '../data/visuals.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import LeadForm from '../components/LeadForm.vue'

const { locale, ui, tx, isEn } = useLocale()
const page = computed(() => content.pages.products[locale.value])
const path = isEn.value ? '/en/products' : '/products'
const brands = Object.values(content.brands)
const brandTo = (b) => (isEn.value ? `/en/products/${b.slugEn}` : `/products/${b.slug}`)
const fish = computed(() => fishCards[locale.value])
const L = (ru, en) => (isEn.value ? en : ru)

useSeo({ title: page.value.title, description: page.value.description, path, crumbs: [{ name: page.value.h1, path }] })
</script>

<template>
  <header class="page-hero has-img vs-phero">
    <div class="page-hero__img" aria-hidden="true"><img :src="img('photos/fish-teal.webp')" alt="" width="1600" height="900" fetchpriority="high" /></div>
    <div class="container">
      <p class="eyebrow">{{ ui.ctaProducts }}</p>
      <h1>{{ page.h1 }}</h1>
      <p>{{ L('Три бренда: солёная и вяленая рыба, премиальная красная икра, красная рыба холодного копчения.', 'Three brands: salted and dried fish, premium red caviar and cold-smoked red fish.') }}</p>
    </div>
  </header>

  <section class="section">
    <div class="container">
      <div class="vs-head" v-reveal><h2>{{ page.brandsTitle }}</h2></div>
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

  <section class="section vs-fish">
    <div class="container">
      <div class="vs-head" v-reveal>
        <p class="eyebrow">{{ L('Справочник', 'Guide') }}</p>
        <h2>{{ page.fishTypesTitle }}</h2>
      </div>
      <div class="vs-fishgrid">
        <article v-for="(f, i) in fish" :key="f.name" class="vs-fc" v-reveal="(i % 2) * 80">
          <div class="vs-fc__pic">
            <img class="vs-fc__whole" :src="img(f.whole)" :alt="f.name" width="600" height="260" loading="lazy" />
            <img class="vs-fc__cut" :src="img(f.cut)" :alt="f.name" width="300" height="300" loading="lazy" />
          </div>
          <h3>{{ f.name }}</h3>
          <dl>
            <div><dt>{{ L('Вкус', 'Taste') }}</dt><dd>{{ f.taste }}</dd></div>
            <div><dt>{{ L('Цвет', 'Color') }}</dt><dd>{{ f.color }}</dd></div>
            <div><dt>{{ L('Структура', 'Structure') }}</dt><dd>{{ f.structure }}</dd></div>
          </dl>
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
