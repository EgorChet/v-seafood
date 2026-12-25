<script setup>
import { computed, ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { content, productsFor } from '../data/content.js'
import { productKind } from '../data/visuals.js'
import { searchWords } from '../data/productNames.js'
import { searchIndex, matcher } from '../lib/search.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import LeadForm from '../components/LeadForm.vue'
import ProductCard from '../components/ProductCard.vue'
import PhotoBg from '../components/PhotoBg.vue'

const { locale, ui, tx, isEn } = useLocale()
const L = (ru, en) => (isEn.value ? en : ru)
const page = computed(() => content.pages.products[locale.value])
const brands = Object.values(content.brands)
const path = isEn.value ? '/en/products/all' : '/products/all'
const productsTo = isEn.value ? '/en/products' : '/products'
const route = useRoute()
const router = useRouter()
const filter = ref('all')
const kind = ref('all')
const q = ref('')
const kinds = [{ id: 'all', t: L('Всё', 'All types') }, { id: 'fish', t: L('Рыба', 'Fish') }, { id: 'caviar', t: L('Икра', 'Caviar') }]
const catalog = brands.flatMap((b) => productsFor(b.slug).map((p) => ({ p, b, kind: productKind(p), index: searchIndex({ text: searchWords(p, b), weight: p.weight }) })))
const found = computed(() => matcher(q.value, catalog.map((x) => x.index)))
const match = (x, brand) =>
  (brand === 'all' || x.b.slug === brand) && (kind.value === 'all' || x.kind === kind.value) && found.value(x.index)
const shown = computed(() => catalog.filter((x) => match(x, filter.value)))
const count = (slug) => catalog.filter((x) => match(x, slug)).length
const reset = () => { filter.value = 'all'; kind.value = 'all'; q.value = '' }
// фильтр хранится в адресе: ссылкой можно поделиться, «Назад» его не теряет
onMounted(() => {
  const at = route.path
  if (brands.some((b) => b.slug === route.query.brand)) filter.value = route.query.brand
  if (['fish', 'caviar'].includes(route.query.type)) kind.value = route.query.type
  if (typeof route.query.q === 'string') q.value = route.query.q
  // адрес обновляем после паузы в наборе: Safari ограничивает частоту изменений истории
  let timer = 0
  onBeforeUnmount(() => clearTimeout(timer))
  const sync = () => {
    if (route.path !== at) return // уже уходим на другую страницу
    const query = {}
    if (filter.value !== 'all') query.brand = filter.value
    if (kind.value !== 'all') query.type = kind.value
    if (q.value.trim()) query.q = q.value.trim()
    router.replace({ query })
  }
  watch([filter, kind], () => { clearTimeout(timer); sync() })
  watch(q, () => { clearTimeout(timer); timer = setTimeout(sync, 300) })
  // повторный клик «Весь каталог» в меню открывает каталог без фильтров
  watch(() => route.query, (v) => { if (route.path === at && !Object.keys(v).length) reset() })
})

useSeo({
  title: `${L('Весь каталог', 'Full catalogue')} — ${page.value.h1}`,
  description: L(`Все ${catalog.length} позиций: слабосолёная и копчёная рыба, красная и частиковая икра брендов Авача, Корсаков и Красное Золото. Фасовка и сроки годности.`, `All ${catalog.length} products: lightly salted and smoked fish, red caviar and roe by Avacha, Korsakov and Red Gold. Pack sizes and shelf life.`),
  path,
  crumbs: [{ name: page.value.h1, path: productsTo }, { name: L('Весь каталог', 'Full catalogue'), path }],
})
</script>

<template>
  <header class="vs-ph vs-ph--slim">
    <PhotoBg class="vs-ph__bg" src="career/hero.webp" alt="" width="1920" height="600" fetchpriority="high" />
    <span class="vs-ph__shade" />
    <div class="container vs-wide"><h1>{{ L('Весь каталог', 'Full catalogue') }}</h1></div>
  </header>

  <section class="section vs-catalog vs-catalog--page">
    <div class="container vs-wide">
      <router-link class="vs-back" :to="productsTo">← {{ page.h1 }}</router-link>
      <div class="vs-find">
        <label class="vs-find__q"><span class="sr-only">{{ L('Поиск по каталогу', 'Search the catalogue') }}</span><input v-model="q" type="search" enterkeyhint="search" :placeholder="L('Найти: форель, икра, 250 г…', 'Search: trout, caviar, 250 g…')" /></label>
        <div class="vs-seg" role="group" :aria-label="L('Тип продукции', 'Product type')">
          <button v-for="k in kinds" :key="k.id" type="button" :aria-pressed="kind === k.id" @click="kind = k.id">{{ k.t }}</button>
        </div>
      </div>
      <div class="vs-chips" role="group" :aria-label="L('Фильтр по бренду', 'Filter by brand')">
        <button type="button" :aria-pressed="filter === 'all'" @click="filter = 'all'">{{ L('Все', 'All') }} <small>{{ count('all') }}</small></button>
        <button v-for="b in brands" :key="b.slug" type="button" :aria-pressed="filter === b.slug" @click="filter = b.slug">{{ tx(b.name) }} <small>{{ count(b.slug) }}</small></button>
      </div>
      <p class="sr-only" role="status">{{ L('Найдено позиций', 'Products found') }}: {{ shown.length }}</p>
      <div v-if="!shown.length" class="vs-empty">
        <p>{{ L('По этому запросу ничего не нашлось.', 'Nothing matches this search.') }}</p>
        <button class="btn btn--dark" type="button" @click="reset">{{ L('Сбросить фильтры', 'Reset filters') }}</button>
      </div>
      <div v-else class="vs-cgrid">
        <ProductCard v-for="x in shown" :key="x.b.slug + x.p.name + x.p.weight + x.p.details" :p="x.p" :brand-name="tx(x.b.name)" />
      </div>
    </div>
  </section>

  <section id="lead" class="section section--dark">
    <div class="container" style="max-width: 640px" v-reveal>
      <LeadForm source="catalog" :title="ui.ctaPrice" with-email with-city />
    </div>
  </section>
</template>
