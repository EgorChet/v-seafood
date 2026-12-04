<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import SocialIcon from './SocialIcon.vue'
import { img } from '../data/site.js'
import { useLocale } from '../composables/useLocale.js'

const solid = ref(false)
const open = ref(false)
const route = useRoute()
const { menu, ui, homeTo, otherLangTo, site, companyName, address } = useLocale()

const onScroll = () => (solid.value = window.scrollY > 24)
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
watch(
  () => route.fullPath,
  () => (open.value = false),
)
watch(open, (v) => {
  if (typeof document !== 'undefined') document.body.style.overflow = v ? 'hidden' : ''
})
</script>

<template>
  <header class="site-header" :class="{ 'is-solid': solid, 'is-open': open }">
    <div class="container">
      <div class="header-actions" style="justify-content: flex-start">
        <a class="header-phone" :href="`tel:${site.phones.sales[0].href}`" data-track="phone_click">
          {{ site.phones.sales[0].label }}
        </a>
      </div>
      <router-link class="logo" :to="homeTo" :aria-label="`${companyName} — ${ui.home}`">
        <img :src="img('logo-white.webp')" :alt="companyName" width="156" height="137" />
      </router-link>
      <div class="header-actions">
        <nav class="nav" aria-label="Main">
          <template v-for="n in menu" :key="n.to">
            <details v-if="n.children" class="nav-drop">
              <summary>{{ n.label }}</summary>
              <div class="nav-drop__menu">
                <router-link :to="n.to">{{ n.label }}</router-link>
                <router-link v-for="c in n.children" :key="c.to" :to="c.to">{{ c.label }}</router-link>
              </div>
            </details>
            <router-link v-else :to="n.to">{{ n.label }}</router-link>
          </template>
        </nav>
        <router-link class="lang-switch" :to="otherLangTo">{{ ui.lang }}</router-link>
        <button class="burger" :aria-expanded="open" :aria-label="ui.home === 'Home' ? 'Menu' : 'Меню'" @click="open = !open">
          <span /><span /><span />
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-menu" :class="{ 'is-open': open }">
    <nav class="mm__links" :aria-label="ui.home === 'Home' ? 'Mobile menu' : 'Мобильное меню'">
      <template v-for="n in menu" :key="n.to">
        <router-link :to="n.to">{{ n.label }}</router-link>
        <div v-if="n.children" class="mm__sub">
          <router-link v-for="c in n.children" :key="c.to" :to="c.to">{{ c.label }}</router-link>
        </div>
      </template>
    </nav>
    <div class="mm__foot">
      <a class="btn" :href="`tel:${site.phones.sales[0].href}`" data-track="phone_click">{{ site.phones.sales[0].label }}</a>
      <div class="mm__soc">
        <a :href="site.social.telegram" target="_blank" rel="noopener" data-track="telegram_click">
          <SocialIcon name="telegram" /> Telegram
        </a>
        <a :href="site.social.vk" target="_blank" rel="noopener" data-track="vk_click">
          <SocialIcon name="vk" /> VK
        </a>
      </div>
      <p>{{ address.short }}</p>
    </div>
  </div>
</template>
