<script setup>
import { useAppUpdate } from '../composables/useAppUpdate.js'
import { useLocale } from '../composables/useLocale.js'
const { isEn } = useLocale()
const { updateAvailable, refreshApp, dismissUpdate } = useAppUpdate()
</script>

<template>
  <Transition name="upd">
    <div v-if="updateAvailable" class="update-banner" role="status">
      <span>{{ isEn ? 'A new version of the site is available' : 'Доступна новая версия сайта' }}</span>
      <div>
        <button type="button" class="btn btn--sm" @click="refreshApp">{{ isEn ? 'Refresh' : 'Обновить' }}</button>
        <button type="button" class="btn btn--ghost btn--sm" @click="dismissUpdate">{{ isEn ? 'Not now' : 'Не сейчас' }}</button>
      </div>
    </div>
  </Transition>
</template>

<style>
.update-banner { position: fixed; z-index: 120; left: 50%; transform: translateX(-50%); bottom: 96px; width: min(560px, calc(100% - 24px)); display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding: 12px 14px 12px 18px; border-radius: 18px; background: #1d232c; color: #fff; border: 1px solid rgba(255, 255, 255, 0.14); box-shadow: 0 16px 50px -10px rgba(0, 0, 0, 0.7); font-size: 0.9rem; font-weight: 600; }
.update-banner span { color: #fff; line-height: 1.35; }
.update-banner div { display: flex; gap: 8px; }
.update-banner .btn { min-height: 44px; text-transform: none; letter-spacing: 0; font-size: 0.9rem; }
.update-banner .btn:not(.btn--ghost) { background: var(--c-brand-strong); color: #fff; border-color: transparent; }
.update-banner .btn--ghost { background: transparent; color: #fff; border: 1px solid rgba(255, 255, 255, 0.4); }
.update-banner .btn--ghost:hover { background: rgba(255, 255, 255, 0.1); color: #fff; }
.upd-enter-active, .upd-leave-active { transition: opacity 0.35s, transform 0.45s var(--ease); }
.upd-enter-from, .upd-leave-to { opacity: 0; transform: translate(-50%, 20px); }
@media (min-width: 900px) { .update-banner { bottom: 24px; } }
</style>
