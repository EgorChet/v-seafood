<script setup>
import { computed } from 'vue'
import { img } from '../data/site.js'
import { productImage } from '../data/visuals.js'
import { useLocale } from '../composables/useLocale.js'

const props = defineProps({ p: { type: Object, required: true }, brandName: String, to: String })
const { isEn } = useLocale()
const src = computed(() => img(productImage(props.p)))
const pack = computed(() => props.p.details.split('. Срок')[0])
const shelf = computed(() => {
  const m = props.p.details.match(/Срок годности: (.+?)\.?$/)
  return m ? m[1] : ''
})
const pack_en = (s) =>
  s.replace('Вакуумная упаковка', 'Vacuum pack').replace('Стеклянная банка', 'Glass jar').replace('Железная банка', 'Tin can').replace('Пластиковая банка', 'Plastic jar').replace('Крафт', 'Kraft')
const w = (s) => (isEn.value ? s.replace(' г', ' g').replace('Весовой', 'By weight') : s)
</script>

<template>
  <article class="pc">
    <div class="pc__img">
      <img :src="src" :alt="p.name" width="480" height="480" loading="lazy" />
      <span class="pc__w">{{ w(p.weight) }}</span>
    </div>
    <div class="pc__body">
      <span v-if="brandName" class="pc__brand">{{ brandName }}</span>
      <h3>{{ p.name }}</h3>
      <p class="pc__pack">{{ isEn ? pack_en(pack) : pack }}</p>
      <p v-if="shelf" class="pc__shelf">{{ isEn ? 'Shelf life' : 'Срок годности' }}: {{ isEn ? shelf.replace('суток','days').replace('месяцев','months').replace('при температуре от','at').replace('до','to').replace('минус','minus').replace('плюс','plus') : shelf }}</p>
    </div>
  </article>
</template>
