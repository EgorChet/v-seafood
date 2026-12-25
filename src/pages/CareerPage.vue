<script setup>
import { computed } from 'vue'
import { img, site } from '../data/site.js'
import { content } from '../data/content.js'
import { careerContent } from '../data/career.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import LeadForm from '../components/LeadForm.vue'
import PhotoBg from '../components/PhotoBg.vue'

const { locale, isEn } = useLocale()
const page = computed(() => content.pages.career[locale.value])
const c = computed(() => careerContent[locale.value])
const path = isEn.value ? '/en/career' : '/career'
const accentFirst = (t) => { const w = t.split(' '); return { a: w[0], b: w.slice(1).join(' ') } }
const accentLast = (t) => { const w = t.split(' '); return { a: w.slice(0, -1).join(' '), b: w[w.length - 1] } }

useSeo({
  title: page.value.title,
  description: page.value.description,
  path,
  crumbs: [{ name: page.value.h1, path }],
})
</script>

<template>
  <header class="vs-ph">
    <PhotoBg class="vs-ph__bg" :src="c.heroImg" alt="" width="1920" height="600" fetchpriority="high" />
    <span class="vs-ph__shade" />
    <div class="container vs-wide"><h1>{{ page.h1 }}</h1></div>
  </header>

  <section class="section vs-cintro">
    <div class="container vs-wide vs-cintro__in" v-reveal>
      <h2><span class="accent">{{ accentFirst(c.introTitle).a }}</span> {{ accentFirst(c.introTitle).b }}</h2>
      <p>{{ c.introText }}</p>
    </div>
  </section>

  <section class="vs-cphoto">
    <div class="container vs-wide">
      <figure v-reveal>
        <img :src="img('career/photo.webp')" :alt="c.photoTitle" width="1600" height="700" loading="lazy" />
        <figcaption><h3>{{ c.photoTitle }}</h3><p>{{ c.photoText }}</p></figcaption>
      </figure>
    </div>
  </section>

  <section class="section vs-coffer">
    <div class="container vs-wide">
      <h2 v-reveal>{{ accentLast(c.offerTitle).a }} <span class="accent">{{ accentLast(c.offerTitle).b }}</span></h2>
      <div class="vs-offers">
        <article v-for="(o, i) in c.offers" :key="o.t" class="vs-offer" v-reveal="(i % 2) * 60">
          <img :src="img(`career/${o.icon}.webp`)" alt="" width="48" height="48" loading="lazy" />
          <div><h3>{{ o.t }}</h3><p>{{ o.d }}</p></div>
        </article>
      </div>
    </div>
  </section>

  <section class="section vs-cjobs">
    <div class="container vs-wide">
      <h2 v-reveal><span class="accent">{{ accentFirst(c.jobsTitle).a }}</span> {{ accentFirst(c.jobsTitle).b }}</h2>
      <div class="vs-acc">
        <details v-for="(j, i) in c.jobs" :key="j.title" :open="i === 0" class="vs-acc__item" v-reveal="i * 50">
          <summary><span>{{ j.title }}</span><i aria-hidden="true" /></summary>
          <div class="vs-acc__body">
            <p v-for="m in j.meta" :key="m" class="vs-acc__meta">{{ m }}</p>
            <p v-if="j.intro">{{ j.intro }}</p>
            <template v-for="b in j.blocks" :key="b.h">
              <h4>{{ b.h }}:</h4>
              <ul><li v-for="l in b.li" :key="l">{{ l }}</li></ul>
            </template>
          </div>
        </details>
      </div>
    </div>
  </section>

  <section id="lead" class="section vs-ccta">
    <div class="container vs-wide vs-ccta__in">
      <div v-reveal>
        <h2><span class="accent">{{ accentFirst(c.ctaTitle).a }}</span> {{ accentFirst(c.ctaTitle).b }}</h2>
        <p>{{ c.ctaText }}</p>
        <a class="vs-ccta__mail" :href="`mailto:${site.emails.job}`" data-track="email_click">{{ site.emails.job }}</a>
      </div>
      <div class="vs-ccta__form" v-reveal="80">
        <LeadForm source="career" to="job" :title="c.formTitle" with-email with-message />
      </div>
    </div>
  </section>
</template>
