<script setup>
import { onMounted, ref } from 'vue'
import { useRequest } from '../composables/useRequest.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import { goal } from '../lib/analytics.js'
import { lastLead, copyText } from '../lib/lead.js'

const { ui, isEn, homeTo, site } = useLocale()
const L = (ru, en) => (isEn.value ? en : ru)
// Без сервера заявку отправляет сам посетитель из почтовой программы — честно говорим об этом.
const online = !!site.formEndpoint
// lastLead живёт в памяти вкладки: при прямом заходе или обновлении страницы письма уже нет
const lead = lastLead.value
const title = online ? ui.value.thanksTitle : lead ? L('Остался один шаг', 'One more step') : L('Письмо ещё не готово', 'No email prepared yet')
const text = online
  ? ui.value.thanksText
  : !lead ? L('Заполните форму, и мы подготовим письмо с вашей заявкой. Или позвоните нам.', 'Fill in the form and we will prepare an email with your request. Or call us.')
  : L('Мы подготовили письмо с вашей заявкой. Нажмите «Отправить» в почтовой программе. Если она не открылась, скопируйте текст заявки или позвоните нам.', 'We have prepared an email with your request. Press “Send” in your mail app. If it did not open, copy the request text or call us.')
useSeo({ title, description: text, path: isEn.value ? '/en/thanks' : '/thanks', noindex: true })
onMounted(() => { if (online || lead) goal('thanks_page') })
const { count, clear } = useRequest()

const copied = ref('')
async function copy() {
  copied.value = (await copyText(lead.text)) ? 'ok' : 'fail'
}
const phone = site.phones.sales[0]
</script>

<template>
  <section class="section thanks">
    <div class="container">
      <h1>{{ title }}</h1>
      <p>{{ text }}</p>
      <div class="thanks__act">
        <template v-if="!online && lead">
          <a class="btn" :href="lead.href">{{ L('Открыть письмо', 'Open the email') }}</a>
          <button class="btn btn--ghost thanks__alt" type="button" @click="copy">{{ copied === 'ok' ? L('Скопировано', 'Copied') : L('Скопировать текст', 'Copy the text') }}</button>
        </template>
        <router-link v-else-if="!online" class="btn" :to="isEn ? '/en/contacts#lead' : '/contacts#lead'">{{ ui.ctaLead }}</router-link>
        <a class="btn btn--ghost thanks__alt" :href="`tel:${phone.href}`" data-track="phone_click">{{ isEn ? phone.intl : phone.label }}</a>
      </div>
      <p v-if="!online && lead" class="thanks__to">{{ L('Адрес для заявки', 'Send it to') }}: <a :href="`mailto:${lead.email}`">{{ lead.email }}</a></p>
      <pre v-if="!online && lead" class="thanks__text" tabindex="0">{{ lead.text }}</pre>
      <p role="status" class="thanks__st">{{ copied === 'fail' ? L('Не удалось скопировать — выделите текст вручную.', 'Could not copy, please select the text manually.') : '' }}</p>
      <p v-if="!online && count && (!lead || lead.items)" class="thanks__list">
        {{ L(`Список позиций сохранён: ${count}.`, `Your item list is saved: ${count}.`) }}
        <button type="button" @click="clear">{{ lead ? L('Письмо отправлено, очистить список', 'Email sent, clear the list') : L('Очистить список', 'Clear the list') }}</button>
      </p>
      <router-link class="thanks__home" :to="homeTo">{{ ui.backHome }}</router-link>
    </div>
  </section>
</template>
