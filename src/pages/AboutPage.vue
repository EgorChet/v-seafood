<script setup>
import { computed, ref } from 'vue'
import { img } from '../data/site.js'
import { content } from '../data/content.js'
import { aboutContent } from '../data/about.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import CountUp from '../components/CountUp.vue'

const { locale, isEn } = useLocale()
const page = computed(() => content.pages.about[locale.value])
const c = computed(() => aboutContent[locale.value])
const path = isEn.value ? '/en/about' : '/about'
const slide = ref(0)
const playing = ref(false)
const go = (d) => { slide.value = (slide.value + d + c.value.slides.length) % c.value.slides.length }
const accentLast = (t) => { const w = t.split(' '); return { a: w.slice(0, -1).join(' '), b: w[w.length - 1] } }
const accentFirst = (t) => { const w = t.split(' '); return { a: w[0], b: w.slice(1).join(' ') } }
const mid = (t) => { const w = t.split(' '); return { a: w[0], b: w.slice(1, 3).join(' '), c: w.slice(3).join(' ') } }
const num = (i) => String(i + 1).padStart(2, '0')

useSeo({
  title: page.value.title,
  description: page.value.description,
  path,
  image: 'about-hero.webp',
  crumbs: [{ name: page.value.h1, path }],
})
</script>

<template>
  <header class="vs-ph">
    <img class="vs-ph__bg" :src="img('career/hero.webp')" alt="" width="1920" height="600" fetchpriority="high" />
    <span class="vs-ph__shade" />
    <div class="container vs-wide"><h1>{{ page.h1 }}</h1></div>
  </header>

  <section class="section vs-about1">
    <div class="container vs-wide">
      <p class="vs-bigword" aria-hidden="true" :style="{ backgroundImage: `url(${img('about/leaders-bg.webp')})` }">{{ c.bigWord }}</p>
      <div class="vs-about1__grid">
        <div class="vs-video" v-reveal>
          <video v-if="playing" src="/video/victoria.mp4" :poster="img('about/video-poster.webp')" controls autoplay playsinline />
          <button v-else type="button" :aria-label="c.play" @click="playing = true">
            <img :src="img('about/video-poster.webp')" alt="" width="900" height="600" loading="lazy" />
            <span class="vs-video__btn"><i /></span>
          </button>
        </div>
        <div v-reveal="80"><p v-for="t in c.text" :key="t">{{ t }}</p></div>
      </div>
    </div>
  </section>

  <section class="vs-leaders">
    <img class="vs-leaders__bg" :src="img('about/leaders-bg.webp')" alt="" width="1920" height="700" loading="lazy" />
    <span class="vs-leaders__shade" />
    <div class="container vs-wide vs-leaders__in">
      <h2 v-reveal><span class="accent">{{ accentFirst(c.leaders).a }}</span> {{ accentFirst(c.leaders).b }}</h2>
      <div class="vs-lstats">
        <div v-for="s in c.stats" :key="s.unit" class="vs-lstat" v-reveal>
          <b><CountUp :to="s.to" plain />&nbsp;<em>{{ s.unit }}</em></b>
          <span>{{ s.label }}</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section vs-journey">
    <div class="container vs-wide">
      <h2 v-reveal>{{ mid(c.journeyTitle).a }} <span class="accent">{{ mid(c.journeyTitle).b }}</span> {{ mid(c.journeyTitle).c }}</h2>
      <div class="vs-slider" v-reveal>
        <div class="vs-slider__track" :style="{ transform: `translateX(-${slide * 100}%)` }">
          <article v-for="(s, i) in c.slides" :key="s.t" class="vs-slide" :aria-hidden="i !== slide">
            <div class="vs-slide__text"><h3>{{ s.t }}</h3><p>{{ s.d }}</p></div>
            <img :src="img(s.img)" :alt="s.t" width="600" height="600" loading="lazy" />
          </article>
        </div>
        <div class="vs-slider__bar"><span>{{ num(slide) }}</span><i><b :style="{ width: ((slide + 1) / c.slides.length) * 100 + '%' }" /></i><span>{{ num(c.slides.length - 1) }}</span></div>
      </div>
      <div class="vs-slider__nav">
        <button type="button" aria-label="←" @click="go(-1)">←</button>
        <button type="button" aria-label="→" @click="go(1)">→</button>
      </div>
    </div>
  </section>

  <section class="section vs-values">
    <div class="container vs-wide">
      <h2 v-reveal>{{ accentLast(c.valuesTitle).a }} <span class="accent">{{ accentLast(c.valuesTitle).b }}</span></h2>
      <div class="vs-values__grid">
        <article v-for="(v, i) in c.values" :key="v.t" class="vs-val" :class="{ 'is-odd': i % 2 }" v-reveal>
          <h3>{{ v.t }}</h3>
          <div class="vs-val__row"><img class="vs-val__icon" :src="img('about/waves.webp')" alt="" width="32" height="32" /><p>{{ v.d }}</p></div>
          <img class="vs-val__pic" :src="img(v.img)" :alt="v.t" width="800" height="450" loading="lazy" />
        </article>
      </div>
    </div>
  </section>

  <section class="section vs-partners">
    <div class="container vs-wide">
      <h2 v-reveal>{{ accentLast(c.partnersTitle).a }} <span class="accent">{{ accentLast(c.partnersTitle).b }}</span></h2>
      <h3 class="vs-partners__h">{{ c.retail }}</h3>
      <p>{{ c.retailText }}</p>
    </div>
    <div class="vs-marquee"><div class="vs-marquee__track"><img v-for="(p, i) in [...content.retailPartners, ...content.retailPartners]" :key="i" :src="img(p.file)" :alt="p.name" height="64" loading="lazy" /></div></div>
    <div class="container vs-wide">
      <h3 class="vs-partners__h">{{ c.producers }}</h3>
      <p>{{ c.producersText }}</p>
    </div>
    <div class="vs-marquee"><div class="vs-marquee__track vs-marquee__track--slow"><img v-for="(p, i) in [...content.producers, ...content.producers]" :key="i" :src="img(p.file)" :alt="p.name" height="84" loading="lazy" /></div></div>
  </section>
</template>
