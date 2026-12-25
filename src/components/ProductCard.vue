<script setup>
import { computed } from 'vue'
import { img } from '../data/site.js'
import { content } from '../data/content.js'
import { productImage } from '../data/visuals.js'
import { productNameEn, productNameRu, requestTitle, shelfEn, packEn, weightEn } from '../data/productNames.js'
import { useLocale } from '../composables/useLocale.js'
import { useRequest } from '../composables/useRequest.js'

const props = defineProps({ p: { type: Object, required: true }, brandName: String, to: String })
const { isEn } = useLocale()
const src = computed(() => img(productImage(props.p)))
const pack = computed(() => props.p.details.split('. Срок')[0])
const shelf = computed(() => {
  const m = props.p.details.match(/Срок годности: (.+?)\.?$/)
  return m ? m[1] : ''
})
const name = computed(() => (isEn.value ? productNameEn(props.p.name) : productNameRu(props.p.name)))
const weight = computed(() => (isEn.value ? weightEn(props.p.weight) : props.p.weight))
const { has, toggle } = useRequest()
const id = computed(() => `${props.p.brand}|${props.p.name}|${props.p.weight}|${pack.value}`)
const added = computed(() => has(id.value))
const add = () => toggle(id.value, requestTitle(id.value, isEn.value, content.brands))
</script>

<template>
  <article class="pc" :class="{ 'pc--link': to }">
    <div class="pc__img">
      <img :src="src" :alt="name" width="480" height="480" loading="lazy" />
      <span class="pc__w">{{ weight }}</span>
    </div>
    <div class="pc__body">
      <span v-if="brandName" class="pc__brand">{{ brandName }}</span>
      <h3><router-link v-if="to" :to="to">{{ name }}</router-link><template v-else>{{ name }}</template></h3>
      <p class="pc__pack">{{ isEn ? packEn(pack) : pack }}</p>
      <p v-if="shelf" class="pc__shelf">{{ isEn ? 'Shelf life' : 'Срок годности' }}: {{ isEn ? shelfEn(shelf) : shelf }}</p>
      <button class="pc__add" type="button" :aria-pressed="added" :aria-label="`${added ? (isEn ? '✓ In request' : '✓ В заявке') : (isEn ? '+ Request' : '+ В заявку')}: ${name}, ${weight}`" @click="add">{{ added ? (isEn ? '✓ In request' : '✓ В заявке') : (isEn ? '+ Request' : '+ В заявку') }}</button>
    </div>
  </article>
</template>
