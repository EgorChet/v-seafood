<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { img } from '../data/site.js'
import { content, t } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import PhotoBg from '../components/PhotoBg.vue'

const route = useRoute()
const { locale, isEn } = useLocale()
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
    <header class="vs-ph">
      <PhotoBg class="vs-ph__bg" src="career/hero.webp" alt="" width="1920" height="600" fetchpriority="high" />
      <span class="vs-ph__shade" />
      <div class="container vs-wide">
        <p class="vs-ph__date">{{ post.date }}</p>
        <h1 class="vs-ph__h1--post">{{ t(post.title, locale) }}</h1>
      </div>
    </header>
    <section class="section vs-post">
      <div class="container" style="max-width: 860px">
        <img :src="img(post.image)" :alt="t(post.title, locale)" width="1200" height="675" class="vs-post__pic" />
        <template v-for="(para, i) in t(post.body, locale)" :key="i">
          <h2 v-if="para.startsWith('## ')" class="vs-post__h">{{ para.slice(3) }}</h2>
          <p v-else>{{ para }}</p>
        </template>
        <router-link class="btn" :to="isEn ? '/en/press' : '/press'">← {{ content.pages.press[locale].h1 }}</router-link>
      </div>
    </section>
  </article>
</template>
