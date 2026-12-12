<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import SocialIcon from './SocialIcon.vue'
import { img } from '../data/site.js'
import { content } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'

const scrolled = ref(false)
const open = ref(false)
const route = useRoute()
const { menu, ui, tx, homeTo, otherLangTo, site, companyName, address, isEn } = useLocale()

/** On a brand page the header carries the brand's logo instead of the company's. */
const brand = computed(() => {
  const m = route.path.replace(/\/$/, '').match(/^(?:\/en)?\/products\/([^/]+)$/)
  if (!m) return null
  return Object.values(content.brands).find((b) => b.slug === m[1] || b.slugEn === m[1]) || null
})

/** Home keeps a transparent header over the dark video hero until the user scrolls. */
const isHome = computed(() => {
  const p = route.path.replace(/\/$/, '') || '/'
  // brand pages open with a full-screen photo hero, header floats over it like on the original
  return p === '/' || p === '/en' || /^(\/en)?\/products\/[^/]+$/.test(p) || /^(\/en)?\/(career|about|cooperation|contacts|press|privacy|press\/[^/]+)$/.test(p)
})

/** Solid bar: always on inner pages; on home after a short scroll; also while menu is open. */
const solid = computed(() => open.value || !isHome.value || scrolled.value)

const onScroll = () => {
  scrolled.value = window.scrollY > 16
}
const closeDrops = () => document.querySelectorAll('.nav-drop[open]').forEach((d) => d.removeAttribute('open'))
const onDoc = (e) => { if (!e.target.closest?.('.nav-drop')) closeDrops() }
const onKey = (e) => {
  if (e.key === 'Escape') { open.value = false; closeDrops() }
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  document.addEventListener('click', onDoc)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  document.removeEventListener('click', onDoc)
})
watch(
  () => route.fullPath,
  () => {
    open.value = false
    closeDrops()
    onScroll()
  },
)
watch(open, (v) => {
  if (typeof document !== 'undefined') { document.body.style.overflow = v ? 'hidden' : ''; document.documentElement.style.overflow = v ? 'hidden' : '' }
})
</script>

<template>
  <header class="site-header" :class="{ 'is-solid': solid, 'is-open': open, 'is-home': isHome }">
    <div class="container">
      <router-link class="logo" :class="{ 'logo--brand': brand }" :to="homeTo" :aria-label="`${companyName} — ${ui.home}`">
        <img
          v-if="brand"
          class="logo__img logo__img--light"
          :src="img(brand.logo)"
          :alt="tx(brand.name)"
          width="88"
          height="66"
        />
        <!-- Opaque dark bar uses white logo; only transparent home-top needs white over video -->
        <img
          v-else
          class="logo__img logo__img--light"
          :src="img('logo-white.webp')"
          :alt="companyName"
          width="88"
          height="78"
        />
      </router-link>
      <div class="header-actions">
        <nav class="nav" aria-label="Main">
          <template v-for="n in menu" :key="n.to">
            <details v-if="n.children" class="nav-drop">
              <summary>{{ n.label }}</summary>
              <div class="nav-drop__menu">
                <router-link :to="n.to">{{ n.label }}</router-link>
                <router-link v-for="c in n.children" :key="c.to" :to="c.to" :class="{ 'has-logo': c.logo }">
                  <img v-if="c.logo" class="nav-logo" :src="img(c.logo)" alt="" width="40" height="32" loading="lazy" />{{ c.label }}
                </router-link>
              </div>
            </details>
            <router-link v-else :to="n.to">{{ n.label }}</router-link>
          </template>
        </nav>
        <a class="header-phone" :href="`tel:${site.phones.sales[0].href}`" data-track="phone_click">
          {{ site.phones.sales[0].label }}
        </a>
        <router-link class="lang-switch" :to="otherLangTo">{{ ui.lang }}</router-link>
        <button
          class="burger"
          :aria-expanded="open"
          :aria-label="isEn ? 'Menu' : 'Меню'"
          @click="open = !open"
        >
          <span /><span /><span />
        </button>
      </div>
    </div>
  </header>

  <div
    class="mobile-menu"
    :class="{ 'is-open': open }"
    @click.self="open = false"
  >
    <nav class="mm__links" :aria-label="isEn ? 'Mobile menu' : 'Мобильное меню'">
      <template v-for="n in menu" :key="n.to">
        <router-link :to="n.to">{{ n.label }}</router-link>
        <div v-if="n.children" class="mm__sub">
          <router-link v-for="c in n.children" :key="c.to" :to="c.to" :class="{ 'has-logo': c.logo }">
            <img v-if="c.logo" class="nav-logo" :src="img(c.logo)" alt="" width="40" height="32" loading="lazy" />{{ c.label }}
          </router-link>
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
