import { ViteSSG } from 'vite-ssg'
import { initAnalytics } from './lib/analytics.js'
import App from './App.vue'
import { content } from './data/content.js'
import './styles/tokens.css'
import './styles/main.css'
import './styles/ds.css'

const pages = {
  Home: () => import('./pages/HomePage.vue'),
  About: () => import('./pages/AboutPage.vue'),
  Products: () => import('./pages/ProductsPage.vue'),
  Catalog: () => import('./pages/CatalogPage.vue'),
  Brand: () => import('./pages/BrandPage.vue'),
  Cooperation: () => import('./pages/CooperationPage.vue'),
  Career: () => import('./pages/CareerPage.vue'),
  Press: () => import('./pages/PressPage.vue'),
  PressPost: () => import('./pages/PressPostPage.vue'),
  Contacts: () => import('./pages/ContactsPage.vue'),
  Legal: () => import('./pages/LegalPage.vue'),
  Thanks: () => import('./pages/ThanksPage.vue'),
  NotFound: () => import('./pages/NotFoundPage.vue'),
}

// несуществующий бренд или новость — честная 404, а не чужая страница
const slugs = (list) => `(${list.join('|')})`
const brandParam = (last) => `:brand${slugs(['avacha', 'korsakov', last])}`
const postParam = `:slug${slugs(content.press.map((p) => p.slug))}`

const ru = [
  { path: '/', component: pages.Home },
  { path: '/about', component: pages.About },
  { path: '/products', component: pages.Products },
  { path: '/products/all', component: pages.Catalog },
  { path: `/products/${brandParam('krasnoe-zoloto')}`, component: pages.Brand },
  { path: '/cooperation', component: pages.Cooperation },
  { path: '/career', component: pages.Career },
  { path: '/press', component: pages.Press },
  { path: `/press/${postParam}`, component: pages.PressPost },
  { path: '/contacts', component: pages.Contacts },
  { path: '/privacy', component: pages.Legal, props: { doc: 'privacy' } },
  { path: '/thanks', component: pages.Thanks, meta: { noindex: true } },
]

const en = [
  { path: '/en/', component: pages.Home },
  { path: '/en/about', component: pages.About },
  { path: '/en/products', component: pages.Products },
  { path: '/en/products/all', component: pages.Catalog },
  { path: `/en/products/${brandParam('red-gold')}`, component: pages.Brand },
  { path: '/en/cooperation', component: pages.Cooperation },
  { path: '/en/career', component: pages.Career },
  { path: '/en/press', component: pages.Press },
  { path: `/en/press/${postParam}`, component: pages.PressPost },
  { path: '/en/contacts', component: pages.Contacts },
  { path: '/en/privacy', component: pages.Legal, props: { doc: 'privacy' } },
  { path: '/en/thanks', component: pages.Thanks, meta: { noindex: true } },
]

// /404 собирается в dist/404.html (его отдаёт хостинг на неизвестных адресах)
const redirects = [
  { path: '/index.html', redirect: '/' },
  { path: '/products/red-gold', redirect: '/products/krasnoe-zoloto' },
  { path: '/en/products/krasnoe-zoloto', redirect: '/en/products/red-gold' },
]
const routes = [...ru, ...en, ...redirects, { path: '/404', component: pages.NotFound }, { path: '/:pathMatch(.*)*', component: pages.NotFound }]

const reveal = {
  mounted(el, binding) {
    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    if (r.top < window.innerHeight * 0.92) return
    el.classList.add('reveal-pending')
    if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('is-in')
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
  },
  getSSRProps: () => ({}),
}

export const createApp = ViteSSG(
  App,
  {
    routes,
    base: import.meta.env.BASE_URL,
    scrollBehavior(to, from, saved) {
      if (saved) return saved
      if (to.path === from.path && !to.hash) return false // смена фильтра в адресе не прокручивает страницу
      if (to.hash) return { el: to.hash, top: 90, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }
      return { top: 0 }
    },
  },
  ({ app, router, isClient }) => {
    app.directive('reveal', reveal)
    if (isClient) initAnalytics(router)
  },
  {
    // «оживляем» готовую разметку, а не рисуем страницу заново: текст на телефоне не появляется дважды.
    // Исключение — 404.html: хостинг отдаёт его на любом адресе и в любом языке, поэтому там рисуем с нуля.
    hydration: typeof document !== 'undefined' && !document.querySelector('.nf'),
  },
)
