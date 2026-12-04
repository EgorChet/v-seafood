<script setup>
import { img } from '../data/site.js'
import { computed } from 'vue'
import { content } from '../data/content.js'
import { site } from '../data/site.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import LeadForm from '../components/LeadForm.vue'

const { locale, ui, isEn } = useLocale()
const page = computed(() => content.pages.career[locale.value])
const jobs = computed(() => content.jobs[locale.value])
const path = isEn.value ? '/en/career' : '/career'

useSeo({
  title: page.value.title,
  description: page.value.description,
  path,
  crumbs: [{ name: page.value.h1, path }],
})
</script>

<template>
  <header class="page-hero has-img vs-phero">
    <div class="page-hero__img" aria-hidden="true"><img :src="img('photos/quality.webp')" alt="" width="1600" height="900" fetchpriority="high" /></div>
    <div class="container">
      <h1>{{ page.h1 }}</h1>
      <p>{{ page.lead }}</p>
    </div>
  </header>

  <section class="section" style="padding-top: 0">
    <div class="container">
      <h2 v-reveal>{{ page.offerTitle }}</h2>
      <div class="grid-4" style="margin-top: 1rem">
        <div v-for="(o, i) in page.offers" :key="o" class="tile" v-reveal="i * 50">{{ o }}</div>
      </div>
    </div>
  </section>

  <section class="section section--soft">
    <div class="container">
      <h2 v-reveal>{{ page.jobsTitle }}</h2>
      <div style="display: grid; gap: 1rem; margin-top: 1.25rem">
        <article v-for="(j, i) in jobs" :key="j.title" class="tile" v-reveal="i * 70">
          <h3>{{ j.title }}</h3>
          <p class="accent" style="font-weight: 700">{{ j.salary }}</p>
          <p>{{ j.duties }}</p>
        </article>
      </div>
      <p style="margin-top: 1.5rem">
        {{ page.cta }}
        <a :href="`mailto:${site.emails.job}`" data-track="email_click">{{ site.emails.job }}</a>
      </p>
    </div>
  </section>

  <section id="lead" class="section">
    <div class="container" style="max-width: 640px" v-reveal>
      <LeadForm :source="'career'" :title="ui.ctaApply" with-email with-message />
    </div>
  </section>
</template>
