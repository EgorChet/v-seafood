<script setup>
import { computed } from 'vue'
import { content } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import LeadForm from '../components/LeadForm.vue'
import SocialIcon from '../components/SocialIcon.vue'
import LineIcon from '../components/LineIcon.vue'
import PhotoBg from '../components/PhotoBg.vue'

const { locale, ui, isEn, site, address } = useLocale()
const page = computed(() => content.pages.contacts[locale.value])
// поиск по адресу: точных координат производства заказчик пока не дал
const mapUrl = `https://yandex.ru/maps/?text=${encodeURIComponent(site.address.ru.full)}`
const path = isEn.value ? '/en/contacts' : '/contacts'

useSeo({
  title: page.value.title,
  description: page.value.description,
  path,
  crumbs: [{ name: page.value.h1, path }],
})

</script>

<template>
  <header class="vs-ph">
    <PhotoBg class="vs-ph__bg" src="career/hero.webp" alt="" width="1920" height="600" fetchpriority="high" />
    <span class="vs-ph__shade" />
    <div class="container vs-wide"><h1>{{ page.h1 }}</h1></div>
  </header>

  <section class="section vs-contacts">
    <div class="container vs-wide">
      <div class="vs-ccard" v-reveal>
        <div class="vs-ccard__info">
          <div class="vs-ccard__row">
            <div>
              <h3>{{ ui.sales }}</h3>
              <a v-for="p in site.phones.sales" :key="p.label" :href="`tel:${p.href}`" data-track="phone_click"><LineIcon name="phone" :size="20" />{{ isEn ? p.intl : p.label }}</a>
            </div>
            <div>
              <h3>{{ ui.quality }}</h3>
              <a :href="`tel:${site.phones.quality.href}`" data-track="phone_click"><LineIcon name="phone" :size="20" />{{ isEn ? site.phones.quality.intl : site.phones.quality.label }}</a>
            </div>
          </div>
          <h3>{{ ui.email }}</h3>
          <a :href="`mailto:${site.emails.info}`" data-track="email_click"><LineIcon name="mail" :size="20" />{{ site.emails.info }} <small>{{ isEn ? '(general)' : '(общая)' }}</small></a>
          <a :href="`mailto:${site.emails.sales}`" data-track="email_click"><LineIcon name="mail" :size="20" />{{ site.emails.sales }} <small>{{ isEn ? '(sales)' : '(продажи)' }}</small></a>
          <h3>{{ isEn ? 'Address' : 'Адрес' }}</h3>
          <p class="vs-ccard__addr"><LineIcon name="pin" :size="20" />{{ address.full }}</p>
          <a class="vs-ccard__map" :href="mapUrl" target="_blank" rel="noopener" data-track="maps_click">{{ isEn ? 'Open in Yandex Maps' : 'Открыть на Яндекс Картах' }} →</a>
          <div class="mm__soc">
            <a :href="site.social.telegram" target="_blank" rel="noopener" data-track="telegram_click" aria-label="Telegram"><SocialIcon name="telegram" /></a>
            <a :href="site.social.vk" target="_blank" rel="noopener" data-track="vk_click" aria-label="VK"><SocialIcon name="vk" /></a>
          </div>
        </div>
        <div id="lead" class="vs-ccard__form">
          <LeadForm source="contacts" :title="ui.ctaContact" with-email with-message />
        </div>
      </div>
    </div>
  </section>
</template>
