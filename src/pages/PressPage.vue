<script setup>
import { computed } from 'vue'
import { img } from '../data/site.js'
import { content, t } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'

const { locale, ui, isEn } = useLocale()
const page = computed(() => content.pages.press[locale.value])
const path = isEn.value ? '/en/press' : '/press'

useSeo({
  title: page.value.title,
  description: page.value.description,
  path,
  crumbs: [{ name: page.value.h1, path }],
})
</script>

<template>
  <header class="page-hero has-img vs-phero">
    <div class="page-hero__img" aria-hidden="true"><img :src="img('photos/sea-sky.webp')" alt="" width="1600" height="900" fetchpriority="high" /></div>
    <div class="container">
      <h1>{{ page.h1 }}</h1>
    </div>
  </header>
  <section class="section" style="padding-top: 0">
    <div class="container vs-press">
      <router-link
        v-for="(post, i) in content.press"
        :key="post.slug"
        class="card"
        :to="isEn ? `/en/press/${post.slug}` : `/press/${post.slug}`"
        v-reveal="i * 80"
      >
        <div class="card__media">
          <img :src="img(post.image)" :alt="t(post.title, locale)" width="800" height="500" loading="lazy" />
        </div>
        <div class="card__body">
          <p class="eyebrow">{{ post.date }}</p>
          <h3>{{ t(post.title, locale) }}</h3>
          <p>{{ t(post.excerpt, locale) }}</p>
          <span class="accent">{{ ui.ctaMore }} →</span>
        </div>
      </router-link>
    </div>
  </section>
</template>
