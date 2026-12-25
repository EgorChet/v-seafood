<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import SocialIcon from './SocialIcon.vue'
import { img } from '../data/site.js'
import { content } from '../data/content.js'
import { late } from '../composables/useLate.js'
import { useLocale } from '../composables/useLocale.js'

const small = (f) => f.replace('.webp', '-sm.webp') // копии логотипов под размер шапки
const scrolled = ref(false)
const open = ref(false)
const ready = ref(false)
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
  return p === '/' || p === '/en' || /^(\/en)?\/products(\/[^/]+)?$/.test(p) || /^(\/en)?\/(career|about|cooperation|contacts|press|privacy|press\/[^/]+)$/.test(p)
})

/** Solid bar: always on inner pages; on home after a short scroll; also while menu is open. */
const solid = computed(() => open.value || !isHome.value || scrolled.value)

const onScroll = () => {
  scrolled.value = window.scrollY > 16
}
const closeDrops = () => document.querySelectorAll('.nav-drop[open]').forEach((d) => d.removeAttribute('open'))
const onDoc = (e) => { if (!e.target.closest?.('.nav-drop')) closeDrops() }
const onDropBlur = (e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) e.currentTarget.removeAttribute('open') }
/** Переключение языка сохраняет фильтры каталога (поисковый запрос — нет: он на другом языке). */
const langTo = computed(() => {
  const { brand: b, type } = ready.value ? route.query : {} // при оживлении страницы ссылка совпадает с готовой разметкой
  return { path: otherLangTo.value, query: { ...(b && { brand: b }), ...(type && { type }) } }
})
/** Клик по ссылке на текущую страницу адрес не меняет, поэтому меню закрываем сами. */
const onNavClick = (e) => { if (e.target.closest?.('a[href]')) { open.value = false; closeDrops() } }
const burger = ref(null)
let wide = null
const onWide = (e) => { if (e.matches) open.value = false }
const onKey = (e) => {
  if (e.key !== 'Escape') return
  const drop = document.querySelector('.nav-drop[open]')
  if (drop?.contains(document.activeElement)) drop.querySelector('summary').focus()
  closeDrops()
  if (open.value) { open.value = false; nextTick(() => burger.value?.focus()) }
}
onMounted(() => {
  ready.value = true
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  document.addEventListener('click', onDoc)
  wide = window.matchMedia('(min-width: 1040px)')
  wide.addEventListener('change', onWide)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  document.removeEventListener('click', onDoc)
  wide?.removeEventListener('change', onWide)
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
  document.body.style.overflow = document.documentElement.style.overflow = v ? 'hidden' : ''
  // пока меню открыто, фокус не уходит на страницу под ним
  document.querySelectorAll('.skip, #main, .site-footer, .float-cta').forEach((el) => { el.inert = v })
})
</script>

<template>
  <header @click="onNavClick" class="site-header" :class="{ 'is-solid': solid, 'is-open': open, 'is-home': isHome }">
    <div class="container">
      <router-link class="logo" :class="{ 'logo--brand': brand }" :to="homeTo" :aria-label="`${companyName} — ${ui.home}`">
        <img
          v-if="brand"
          class="logo__img logo__img--light"
          :src="img(small(brand.logo))"
          :alt="tx(brand.name)"
          width="88"
          height="66"
        />
        <!-- Opaque dark bar uses white logo; only transparent home-top needs white over video -->
        <img
          v-else
          class="logo__img logo__img--light"
          :src="img('logo-white-sm.webp')"
          :alt="companyName"
          width="88"
          height="78"
        />
      </router-link>
      <div class="header-actions">
        <nav class="nav" :aria-label="isEn ? 'Main menu' : 'Главное меню'">
          <template v-for="n in menu" :key="n.to">
            <details v-if="n.children" class="nav-drop" @focusout="onDropBlur">
              <summary>{{ n.label }}</summary>
              <div class="nav-drop__menu">
                <router-link :to="n.to">{{ n.label }}</router-link>
                <router-link v-for="c in n.children" :key="c.to" :to="c.to" :class="{ 'has-logo': c.logo }">
                  <img v-if="c.logo" class="nav-logo" :src="late || open ? img(small(c.logo)) : undefined" alt="" width="40" height="32" loading="lazy" />{{ c.label }}
                </router-link>
              </div>
            </details>
            <router-link v-else :to="n.to">{{ n.label }}</router-link>
          </template>
        </nav>
        <a class="header-phone" :href="`tel:${site.phones.sales[0].href}`" data-track="phone_click">
          {{ isEn ? site.phones.sales[0].intl : site.phones.sales[0].label }}
        </a>
        <router-link class="lang-switch" :to="langTo" :aria-label="isEn ? 'RU — русская версия' : 'EN — English version'">{{ ui.lang }}</router-link>
        <button
          ref="burger"
          type="button"
          class="burger"
          aria-controls="mobile-menu"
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
    id="mobile-menu"
    class="mobile-menu"
    :class="{ 'is-open': open }"
    @click.self="open = false"
  >
    <nav @click="onNavClick" class="mm__links" :aria-label="isEn ? 'Mobile menu' : 'Мобильное меню'">
      <template v-for="n in menu" :key="n.to">
        <router-link :to="n.to">{{ n.label }}</router-link>
        <div v-if="n.children" class="mm__sub">
          <router-link v-for="c in n.children" :key="c.to" :to="c.to" :class="{ 'has-logo': c.logo }">
            <img v-if="c.logo" class="nav-logo" :src="late || open ? img(small(c.logo)) : undefined" alt="" width="40" height="32" loading="lazy" />{{ c.label }}
          </router-link>
        </div>
      </template>
    </nav>
    <div class="mm__foot">
      <a class="btn" :href="`tel:${site.phones.sales[0].href}`" data-track="phone_click">{{ isEn ? site.phones.sales[0].intl : site.phones.sales[0].label }}</a>
      <div class="mm__soc">
        <a :href="site.social.telegram" target="_blank" rel="noopener" data-track="telegram_click">
          <SocialIcon name="telegram" /><span>Telegram</span>
        </a>
        <a :href="site.social.vk" target="_blank" rel="noopener" data-track="vk_click">
          <SocialIcon name="vk" /><span>VK</span>
        </a>
      </div>
      <p>{{ address.short }}</p>
    </div>
  </div>
</template>
