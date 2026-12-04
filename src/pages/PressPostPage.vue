<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { img } from '../data/site.js'
import { content, t } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'

const route = useRoute()
const { locale, ui, isEn } = useLocale()
const post = computed(() => content.press.find((p) => p.slug === route.params.slug) || content.press[0])
const path = computed(() => (isEn.value ? `/en/press/${post.value.slug}` : `/press/${post.value.slug}`))

useSeo({
  title: t(post.value.title, locale.value),
  description: t(post.value.excerpt, locale.value),
  path: path.value,
  image: post.value.image,
  type: 'article',
  crumbs: [
    { name: content.pages.press[locale.value].h1, path: isEn.value ? '/en/press' : '/press' },
    { name: t(post.value.title, locale.value), path: path.value },
  ],
})
</script>

<template>
  <article>
    <header class="page-hero has-img vs-phero">
    <div class="page-hero__img" aria-hidden="true"><img :src="img('photos/dusk-boat.webp')" alt="" width="1600" height="900" fetchpriority="high" /></div>
    <div class="container" style="max-width: 760px">
        <p class="eyebrow">{{ post.date }}</p>
        <h1>{{ t(post.title, locale) }}</h1>
      </div>
    </header>
    <section class="section" style="padding-top: 0">
      <div class="container" style="max-width: 760px">
        <img :src="img(post.image)" :alt="t(post.title, locale)" width="1200" height="750" style="border-radius: var(--radius); margin-bottom: 1.5rem" />
        <p v-for="(para, i) in t(post.body, locale)" :key="i">{{ para }}</p>
        <router-link class="btn btn--ghost" :to="isEn ? '/en/press' : '/press'">← {{ ui.ctaMore }}</router-link>
      </div>
    </section>
  </article>
</template>
