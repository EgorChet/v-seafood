<script setup>
import { img } from '../data/site.js'
import { computed } from 'vue'
import { content } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import { site } from '../data/site.js'

defineProps({ doc: { type: String, default: 'privacy' } })

const { locale, isEn, address } = useLocale()
const page = computed(() => content.pages.privacy[locale.value])
const path = isEn.value ? '/en/privacy' : '/privacy'

useSeo({
  title: page.value.title,
  description: page.value.description,
  path,
  crumbs: [{ name: page.value.h1, path }],
})
</script>

<template>
  <header class="page-hero has-img vs-phero">
    <div class="page-hero__img" aria-hidden="true"><img :src="img('photos/sunset-beach.webp')" alt="" width="1600" height="900" fetchpriority="high" /></div>
    <div class="container" style="max-width: 760px">
      <h1>{{ page.h1 }}</h1>
    </div>
  </header>
  <section class="section" style="padding-top: 0">
    <div class="container" style="max-width: 760px" v-reveal>
      <template v-if="isEn">
        <p>This Privacy Policy describes how {{ site.legalName }} (“we”) processes personal data collected via {{ site.name.en }} website forms.</p>
        <p>We may collect your name, phone number, email address and message content when you submit a request.</p>
        <p>Data is used to respond to enquiries and for related business communication. Contact: {{ site.emails.info }}.</p>
        <p>Operator address: {{ address.full }}.</p>
        <p><!-- TODO: add INN/OGRN and publication date when provided by the client --></p>
      </template>
      <template v-else>
        <p>Настоящая Политика определяет порядок обработки персональных данных оператором {{ site.legalName }} на сайте v-seafood.ru.</p>
        <p>При отправке форм мы можем получать имя, телефон, адрес электронной почты и текст сообщения.</p>
        <p>Данные используются для ответа на обращения и связанной деловой коммуникации. Контакт: {{ site.emails.info }}.</p>
        <p>Адрес оператора: {{ address.full }}.</p>
        <p><!-- TODO: добавить ИНН/ОГРН и дату публикации по данным заказчика. Полный текст 12 разделов — перенести дословно из /privacy-policy/ при финальной сверке. --></p>
      </template>
    </div>
  </section>
</template>
