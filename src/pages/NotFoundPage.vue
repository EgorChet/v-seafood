<script setup>
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'

const { ui, homeTo, isEn } = useLocale()
useSeo({
  title: ui.value.notFound,
  description: ui.value.notFound,
  path: isEn.value ? '/en/404' : '/404',
  noindex: true,
})
</script>

<template>
  <section class="section nf" style="min-height: 70svh; display: grid; place-items: center">
    <div class="container" style="text-align: center">
      <h1>404</h1>
      <p>{{ ui.notFound }}</p>
      <div class="nf__act">
        <router-link class="btn" :to="homeTo">{{ ui.backHome }}</router-link>
        <router-link class="btn btn--dark" :to="isEn ? '/en/products/all' : '/products/all'">{{ isEn ? 'Full catalogue' : 'Весь каталог' }}</router-link>
      </div>
    </div>
  </section>
</template>
