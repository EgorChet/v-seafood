<script setup>
import { onMounted } from 'vue'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import { goal } from '../lib/analytics.js'

const { ui, isEn, homeTo } = useLocale()
useSeo({
  title: ui.value.thanksTitle,
  description: ui.value.thanksText,
  path: isEn.value ? '/en/thanks' : '/thanks',
  noindex: true,
})
onMounted(() => goal('thanks_page'))
</script>

<template>
  <section class="section" style="min-height: 70svh; display: grid; place-items: center">
    <div class="container" style="text-align: center; max-width: 560px">
      <h1>{{ ui.thanksTitle }}</h1>
      <p>{{ ui.thanksText }}</p>
      <router-link class="btn" :to="homeTo">{{ ui.backHome }}</router-link>
    </div>
  </section>
</template>
