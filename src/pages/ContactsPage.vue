<script setup>
import { img } from '../data/site.js'
import { computed, onMounted } from 'vue'
import { content } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import LeadForm from '../components/LeadForm.vue'
import SocialIcon from '../components/SocialIcon.vue'

const { locale, ui, isEn, site, address } = useLocale()
const page = computed(() => content.pages.contacts[locale.value])
const path = isEn.value ? '/en/contacts' : '/contacts'

useSeo({
  title: page.value.title,
  description: page.value.description,
  path,
  crumbs: [{ name: page.value.h1, path }],
})

onMounted(() => {
  if (document.getElementById('ymap-script')) return
  const s = document.createElement('script')
  s.id = 'ymap-script'
  s.async = true
  s.src = site.mapEmbed
  document.getElementById('map')?.appendChild(s)
})
</script>

<template>
  <header class="page-hero has-img vs-phero">
    <div class="page-hero__img" aria-hidden="true"><img :src="img('photos/beach-wide.webp')" alt="" width="1920" height="600" fetchpriority="high" /></div>
    <div class="container">
      <h1>{{ page.h1 }}</h1>
      <p>{{ address.full }}</p>
    </div>
  </header>

  <section class="section" style="padding-top: 0">
    <div class="container grid-2">
      <div v-reveal>
        <h3>{{ ui.sales }}</h3>
        <p>
          <a v-for="p in site.phones.sales" :key="p.label" :href="`tel:${p.href}`" style="display: block" data-track="phone_click">{{
            isEn ? p.intl : p.label
          }}</a>
        </p>
        <h3>{{ ui.quality }}</h3>
        <p>
          <a :href="`tel:${site.phones.quality.href}`" data-track="phone_click">{{
            isEn ? site.phones.quality.intl : site.phones.quality.label
          }}</a>
        </p>
        <h3>{{ ui.email }}</h3>
        <p>
          <a :href="`mailto:${site.emails.info}`" data-track="email_click">{{ site.emails.info }}</a><br />
          <a :href="`mailto:${site.emails.sales}`" data-track="email_click">{{ site.emails.sales }}</a>
        </p>
        <div class="mm__soc" style="margin-top: 1rem">
          <a :href="site.social.telegram" target="_blank" rel="noopener" data-track="telegram_click" aria-label="Telegram"
            ><SocialIcon name="telegram"
          /></a>
          <a :href="site.social.vk" target="_blank" rel="noopener" data-track="vk_click" aria-label="VK"><SocialIcon name="vk" /></a>
        </div>
        <!-- TODO: точные lat/lng для JSON-LD -->
        <div id="map" class="vs-map" />
      </div>
      <div id="lead" v-reveal="80">
        <LeadForm :source="'contacts'" :title="ui.ctaContact" with-email with-message />
      </div>
    </div>
  </section>
</template>
