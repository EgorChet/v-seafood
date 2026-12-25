import { useHead } from '@unhead/vue'
import { SITE_URL, site, twinPath, localeFromPath } from '../data/site.js'

const abs = (path) => {
  const p = path === '/' || path === '/en/' ? path : path.replace(/\/?$/, '/')
  return `${SITE_URL}${p}`
}

export function organizationLd(locale = 'ru') {
  const a = site.address[locale]
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#org`,
    name: site.name[locale],
    legalName: site.legalName,
    description: site.tagline[locale],
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/img/logo-white.webp`,
    image: `${SITE_URL}/img/og-cover.webp`,
    telephone: site.phones.sales[0].href,
    email: site.emails.info,
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    sameAs: [site.social.telegram, site.social.vk],
  }
  if (site.inn) ld.taxID = site.inn
  if (site.geo) ld.geo = { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng }
  return ld
}


const clampTitle = (t, bare) => {
  if (t.length <= 65) return t
  const b = bare || t
  if (b.length <= 65) return b
  return b.slice(0, 62).replace(/\s+\S*$/, '') + '…'
}
const clampDesc = (d, name) => {
  d = (d || '').trim()
  if (d.length > 160) return d.slice(0, 157).replace(/\s+\S*$/, '') + '…'
  if (d.length < 50 && name) return `${d.replace(/[.\s]+$/, '')}. ${name}.`
  return d
}

export function useSeo({
  title,
  description,
  path = '/',
  image = 'og-cover.webp',
  noindex = false,
  crumbs = [],
  ld = [],
  type = 'website',
}) {
  const locale = localeFromPath(path)
  const name = site.name[locale]
  const isHome = path === '/' || path === '/en/'
  const bare = String(title || '')
    .replace(/\s*[—|-]\s*(Виктория|Victoria)\s*$/i, '')
    .trim()
  const fullTitle0 = isHome ? title : `${bare || title} — ${name}`
  const fullTitle = clampTitle(fullTitle0, title)
  const url = abs(path)
  const alt = twinPath(path)
  const altUrl = abs(alt)
  const og = image.startsWith('http') ? image : `${SITE_URL}/img/${image}`
  const graph = [organizationLd(locale), ...ld]
  if (crumbs.length) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { name: locale === 'en' ? 'Home' : 'Главная', path: locale === 'en' ? '/en/' : '/' },
        ...crumbs,
      ].map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: abs(c.path),
      })),
    })
  }
  useHead({
    title: fullTitle,
    htmlAttrs: { lang: locale === 'en' ? 'en' : 'ru' },
    meta: [
      { name: 'description', content: clampDesc(description, name) },
      { name: 'robots', content: noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large' },
      { property: 'og:type', content: type },
      { property: 'og:locale', content: locale === 'en' ? 'en_US' : 'ru_RU' },
      { property: 'og:site_name', content: name },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: clampDesc(description, name) },
      { property: 'og:url', content: url },
      { property: 'og:image', content: og },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    link: [
      { rel: 'canonical', href: url },
      { rel: 'alternate', hreflang: 'ru', href: abs(locale === 'ru' ? path : twinPath(path)) },
      { rel: 'alternate', hreflang: 'en', href: abs(locale === 'en' ? path : twinPath(path)) },
      { rel: 'alternate', hreflang: 'x-default', href: abs(locale === 'ru' ? path : twinPath(path)) },
    ],
    script: graph.map((g) => ({ type: 'application/ld+json', innerHTML: JSON.stringify(g) })),
  })
}
