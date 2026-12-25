<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { site } from '../data/site.js'
import { content } from '../data/content.js'
import { requestTitle } from '../data/productNames.js'
import { goal, attribution, attributionLine } from '../lib/analytics.js'
import { lastLead, validPhone, validEmail, prettyPhone, focusInvalid } from '../lib/lead.js'
import { useLocale } from '../composables/useLocale.js'
import { useRequest } from '../composables/useRequest.js'

const props = defineProps({
  source: { type: String, default: 'site' },
  title: { type: String, default: '' },
  text: { type: String, default: '' },
  withMessage: { type: Boolean, default: false },
  withCity: { type: Boolean, default: false },
  withType: { type: Boolean, default: false },
  withEmail: { type: Boolean, default: true },
  /** куда отправлять: sales — отдел продаж, job — отклики на вакансии */
  to: { type: String, default: 'sales' },
})

const router = useRouter()
const { ui, locale, privacyTo, isEn } = useLocale()

const name = ref('')
const phone = ref('')
const email = ref('')
const city = ref('')
const clientType = ref('')
const message = ref('')
const agree = ref(false)
const hp = ref('')
const state = ref('idle')
const form = ref(null)
const tried = ref(false)
const { items, remove, clear } = useRequest()
const list = computed(() => (props.to === 'sales' ? items.value.map(({ id }) => ({ id, title: requestTitle(id, isEn.value, content.brands) })) : []))
const L = (ru, en) => (isEn.value ? en : ru)
const err = computed(() => !tried.value ? {} : {
  phone: validPhone(phone.value) ? '' : L('Укажите телефон — не меньше 10 цифр', 'Enter a phone number, at least 10 digits'),
  email: !email.value || validEmail(email.value) ? '' : L('Проверьте адрес почты', 'Check the email address'),
  agree: agree.value ? '' : L('Нужно согласие на обработку данных', 'Your consent is required'),
})

const btnLabel = computed(() => ui.value.formSend)

async function submit() {
  if (hp.value) return
  tried.value = true
  if (err.value.phone || err.value.email || err.value.agree) {
    state.value = 'idle'
    return focusInvalid(form.value)
  }
  state.value = 'sending'
  const payload = {
    name: name.value,
    phone: phone.value,
    email: email.value,
    city: city.value,
    clientType: clientType.value,
    message: message.value,
    items: list.value.map((x) => x.title),
    source: props.source,
    locale: locale.value,
    page: typeof location !== 'undefined' ? location.href : '',
    attribution: attribution(),
  }
  if (site.formEndpoint) {
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error(String(res.status))
    } catch {
      state.value = 'error'
      return
    }
  } else {
    const row = (k, v) => v && `${k}: ${v}`
    const text = [
      `${L('Заявка с сайта', 'Website request')} (${props.source})`,
      row(ui.value.formName, name.value),
      row(ui.value.formPhone, phone.value),
      row(ui.value.formEmail, email.value),
      row(ui.value.formCity, city.value),
      row(ui.value.formType, clientType.value),
      row(ui.value.formMessage, message.value),
      list.value.length && `\n${L('Позиции', 'Items')}:\n${list.value.map((x, i) => `${i + 1}. ${x.title}`).join('\n')}`,
      attributionLine() && `\n${attributionLine()}`,
    ].filter(Boolean).join('\n')
    const to = site.emails[props.to] || site.emails.sales
    const subject = props.to === 'job' ? L('Отклик на вакансию', 'Job application') : L('Заявка с сайта', 'Website request')
    const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
    lastLead.value = { text, href, email: to }
    window.location.href = href
  }
  goal('lead_form', { source: props.source })
  state.value = 'ok'
  if (list.value.length) clear()
  router.push(isEn.value ? '/en/thanks' : '/thanks')
}
</script>

<template>
  <form ref="form" class="lead" novalidate @submit.prevent="submit">
    <h2 v-if="title">{{ title }}</h2>
    <p v-if="text">{{ text }}</p>
    <div v-if="list.length" class="lead__items">
      <b>{{ L('В заявке', 'In your request') }}: {{ list.length }}</b>
      <ul>
        <li v-for="x in list" :key="x.id"><span>{{ x.title }}</span><button type="button" :aria-label="`${L('Убрать', 'Remove')}: ${x.title}`" @click="remove(x.id)">×</button></li>
      </ul>
    </div>
    <label>
      <span>{{ ui.formName }}</span>
      <input v-model="name" type="text" autocomplete="name" :placeholder="ui.formName" />
    </label>
    <label>
      <span>{{ ui.formPhone }} *</span>
      <input v-model="phone" type="tel" autocomplete="tel" inputmode="tel" required :placeholder="isEn ? ui.formPhone : '+7 (___) ___-__-__'" :aria-invalid="!!err.phone" @blur="phone = prettyPhone(phone)" />
      <em v-if="err.phone" class="field-err">{{ err.phone }}</em>
    </label>
    <label v-if="withEmail">
      <span>{{ ui.formEmail }}</span>
      <input v-model="email" type="email" autocomplete="email" inputmode="email" placeholder="name@company.ru" :aria-invalid="!!err.email" />
      <em v-if="err.email" class="field-err">{{ err.email }}</em>
    </label>
    <label v-if="withCity">
      <span>{{ ui.formCity }}</span>
      <input v-model="city" type="text" :placeholder="ui.formCity" />
    </label>
    <label v-if="withType">
      <span>{{ ui.formType }}</span>
      <select v-model="clientType">
        <option value="" disabled>{{ ui.formType }}</option>
        <option v-for="t in ui.formTypes" :key="t" :value="t">{{ t }}</option>
      </select>
    </label>
    <label v-if="withMessage">
      <span>{{ ui.formMessage }}</span>
      <textarea v-model="message" :placeholder="ui.formMessage" />
    </label>
    <label class="lead__consent">
      <input v-model="agree" type="checkbox" required :aria-invalid="!!err.agree" />
      <span>{{ ui.formConsent }} <router-link :to="privacyTo">{{ ui.formConsentLink }}</router-link><em v-if="err.agree" class="field-err">{{ err.agree }}</em></span>
    </label>
    <input v-model="hp" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
    <button class="btn js-primary-cta" type="submit" :disabled="state === 'sending'">{{ btnLabel }}</button>
    <p v-if="state === 'error'" class="field-err" role="alert">{{ L('Не получилось отправить. Попробуйте ещё раз или позвоните:', 'Could not send. Please try again or call:') }} <a :href="`tel:${site.phones.sales[0].href}`">{{ isEn ? site.phones.sales[0].intl : site.phones.sales[0].label }}</a></p>
  </form>
</template>
