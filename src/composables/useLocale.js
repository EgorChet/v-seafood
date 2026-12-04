import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { localeFromPath, twinPath, nav, site } from '../data/site.js'
import { content, t } from '../data/content.js'

export function useLocale() {
  const route = useRoute()
  const locale = computed(() => localeFromPath(route.path))
  const isEn = computed(() => locale.value === 'en')
  const ui = computed(() => content.ui[locale.value])
  const menu = computed(() => nav[locale.value])
  const homeTo = computed(() => (isEn.value ? '/en/' : '/'))
  const privacyTo = computed(() => (isEn.value ? '/en/privacy' : '/privacy'))
  const otherLangTo = computed(() => twinPath(route.path))
  const address = computed(() => site.address[locale.value])
  const companyName = computed(() => site.name[locale.value])
  const tagline = computed(() => site.tagline[locale.value])
  const copyright = computed(() => site.copyright[locale.value])
  const tx = (dict) => t(dict, locale.value)

  return {
    locale,
    isEn,
    ui,
    menu,
    homeTo,
    privacyTo,
    otherLangTo,
    address,
    companyName,
    tagline,
    copyright,
    tx,
    site,
  }
}
