<script setup>
import SocialIcon from './SocialIcon.vue'
import { img } from '../data/site.js'
import { useLocale } from '../composables/useLocale.js'
import { track } from '../lib/analytics.js'

const { menu, ui, privacyTo, homeTo, companyName, copyright, site, address, isEn } = useLocale()
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__top">
        <router-link :to="homeTo" :aria-label="companyName">
          <img :src="img('logo-white-sm.webp')" :alt="companyName" width="120" height="105" />
        </router-link>
        <div class="mm__soc">
          <a :href="site.social.telegram" target="_blank" rel="noopener" data-track="telegram_click" aria-label="Telegram"
            ><SocialIcon name="telegram"
          /></a>
          <a :href="site.social.vk" target="_blank" rel="noopener" data-track="vk_click" aria-label="VK"
            ><SocialIcon name="vk"
          /></a>
        </div>
      </div>
      <div class="site-footer__grid">
        <div>
          <p class="site-footer__addr">{{ address.full }}</p>
        </div>
        <div>
          <h3>{{ ui.sales }}</h3>
          <p>
            <a
              v-for="p in site.phones.sales"
              :key="p.href + p.label"
              :href="`tel:${p.href}`"
              class="site-footer__ph"
              data-track="phone_click"
              @click="track('phone_click')"
              >{{ isEn ? p.intl : p.label }}</a
            >
          </p>
        </div>
        <div>
          <h3>{{ ui.email }}</h3>
          <p>
            <a :href="`mailto:${site.emails.info}`" class="site-footer__ph" data-track="email_click">{{ site.emails.info }}</a>
            <a :href="`mailto:${site.emails.sales}`" class="site-footer__ph" data-track="email_click">{{ site.emails.sales }}</a>
          </p>
        </div>
        <div class="site-footer__q">
          <h3>{{ ui.quality }}</h3>
          <p>
            <a :href="`tel:${site.phones.quality.href}`" data-track="phone_click">{{ isEn ? site.phones.quality.intl : site.phones.quality.label }}</a>
          </p>
        </div>
      </div>
      <ul class="site-footer__nav">
        <li v-for="n in menu" :key="n.to"><router-link :to="n.to">{{ n.label }}</router-link></li>
      </ul>
      <div class="site-footer__copy">
        <span>{{ copyright }}</span>
        <router-link :to="privacyTo">{{ ui.privacy }}</router-link>
      </div>
    </div>
  </footer>
</template>
