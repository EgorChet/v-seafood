<script setup>
import { onMounted, ref } from 'vue'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import { goal } from '../lib/analytics.js'
import { lastLead, copyText } from '../lib/lead.js'

const { ui, isEn, homeTo, site } = useLocale()
const L = (ru, en) => (isEn.value ? en : ru)
// Без сервера заявку отправляет сам посетитель из почтовой программы — честно говорим об этом.
const online = !!site.formEndpoint
const title = online ? ui.value.thanksTitle : L('Остался один шаг', 'One more step')
const text = online
  ? ui.value.thanksText
  : L('Мы подготовили письмо с вашей заявкой. Нажмите «Отправить» в почтовой программе. Если она не открылась, скопируйте текст заявки или позвоните нам.', 'We have prepared an email with your request. Press “Send” in your mail app. If it did not open, copy the request text or call us.')
useSeo({ title, description: text, path: isEn.value ? '/en/thanks' : '/thanks', noindex: true })
onMounted(() => goal('thanks_page'))

const copied = ref('')
async function copy() {
  copied.value = (await copyText(lastLead.value.text)) ? 'ok' : 'fail'
}
const phone = site.phones.sales[0]
</script>

<template>
  <section class="section thanks">
    <div class="container">
      <h1>{{ title }}</h1>
      <p>{{ text }}</p>
      <div class="thanks__act">
        <template v-if="!online && lastLead">
          <a class="btn" :href="lastLead.href">{{ L('Открыть письмо', 'Open the email') }}</a>
          <button class="btn btn--ghost thanks__alt" type="button" @click="copy">{{ copied === 'ok' ? L('Скопировано', 'Copied') : L('Скопировать текст', 'Copy the text') }}</button>
        </template>
        <a class="btn btn--ghost thanks__alt" :href="`tel:${phone.href}`" data-track="phone_click">{{ isEn ? phone.intl : phone.label }}</a>
      </div>
      <p v-if="!online && lastLead" class="thanks__to">{{ L('Адрес для заявки', 'Send it to') }}: <a :href="`mailto:${lastLead.email}`">{{ lastLead.email }}</a></p>
      <pre v-if="!online && lastLead" class="thanks__text" tabindex="0">{{ lastLead.text }}</pre>
      <p role="status" class="thanks__st">{{ copied === 'fail' ? L('Не удалось скопировать — выделите текст вручную.', 'Could not copy, please select the text manually.') : '' }}</p>
      <router-link class="thanks__home" :to="homeTo">{{ ui.backHome }}</router-link>
    </div>
  </section>
</template>
