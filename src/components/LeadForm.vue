<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { site } from '../data/site.js'
import { goal, attribution, attributionLine } from '../lib/analytics.js'
import { useLocale } from '../composables/useLocale.js'

const props = defineProps({
  source: { type: String, default: 'site' },
  title: { type: String, default: '' },
  text: { type: String, default: '' },
  withMessage: { type: Boolean, default: false },
  withCity: { type: Boolean, default: false },
  withType: { type: Boolean, default: false },
  withEmail: { type: Boolean, default: true },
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

const btnLabel = computed(() => ui.value.formSend)

async function submit() {
  if (hp.value) return
  if (!agree.value || phone.value.replace(/\D/g, '').length < 10) {
    state.value = 'error'
    return
  }
  state.value = 'sending'
  const payload = {
    name: name.value,
    phone: phone.value,
    email: email.value,
    city: city.value,
    clientType: clientType.value,
    message: message.value,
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
    const body = encodeURIComponent(
      `Заявка / Lead (${props.source})\n${name.value}\n${phone.value}\n${email.value}\n${city.value}\n${clientType.value}\n${message.value}${attributionLine() ? `\n\n${attributionLine()}` : ''}`,
    )
    window.location.href = `mailto:${site.emails.sales}?subject=${encodeURIComponent('Lead from website')}&body=${body}`
  }
  goal('lead_form', { source: props.source })
  state.value = 'ok'
  router.push(isEn.value ? '/en/thanks' : '/thanks')
}
</script>

<template>
  <form class="lead" novalidate @submit.prevent="submit">
    <h2 v-if="title">{{ title }}</h2>
    <p v-if="text">{{ text }}</p>
    <label>
      <span>{{ ui.formName }}</span>
      <input v-model="name" type="text" autocomplete="name" :placeholder="ui.formName" />
    </label>
    <label>
      <span>{{ ui.formPhone }} *</span>
      <input v-model="phone" type="tel" autocomplete="tel" inputmode="tel" required :placeholder="ui.formPhone" />
    </label>
    <label v-if="withEmail">
      <span>{{ ui.formEmail }}</span>
      <input v-model="email" type="email" autocomplete="email" :placeholder="ui.formEmail" />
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
      <input v-model="agree" type="checkbox" required />
      <span>{{ ui.formConsent }} <router-link :to="privacyTo">{{ ui.formConsentLink }}</router-link></span>
    </label>
    <input v-model="hp" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
    <button class="btn js-primary-cta" type="submit" :disabled="state === 'sending'">{{ btnLabel }}</button>
    <p v-if="state === 'error'" style="color: #ff8a6a; margin: 0">{{ isEn ? 'Please check the phone and consent.' : 'Проверьте телефон и согласие.' }}</p>
  </form>
</template>
