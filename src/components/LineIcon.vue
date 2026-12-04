<script setup>
defineProps({ name: { type: String, required: true } })
const paths = {
  award: 'M12 3l2.4 2.1 3.2-.2.8 3.1 2.6 1.9-1.3 3 1.3 3-2.6 1.9-.8 3.1-3.2-.2L12 23l-2.4-2.3-3.2.2-.8-3.1L3 15.9l1.3-3-1.3-3 2.6-1.9.8-3.1 3.2.2zM9 12l2 2 4-4',
  box: 'M3 7.5L12 3l9 4.5v9L12 21l-9-4.5zM3 7.5l9 4.5 9-4.5M12 12v9M7.5 5.3l9 4.5',
  fish: 'M2 12c3-5 8-6 12-4 3 1.3 5 3 8 4-3 1-5 2.7-8 4-4 2-9 1-12-4zM17 11.5h.01M6 12c1.5 1 3 1.5 4.5 1.5',
  waves: 'M3 9c2.5-2.5 4.5-2.5 6.5 0s4 2.5 6.5 0 4-2.5 5 -1M3 14c2.5-2.5 4.5-2.5 6.5 0s4 2.5 6.5 0 4-2.5 5-1M3 19c2.5-2.5 4.5-2.5 6.5 0s4 2.5 6.5 0 4-2.5 5-1',
  doc: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7M9 9h3',
  tm: 'M12 3a9 9 0 100 18 9 9 0 000-18zM7.5 10h4M9.5 10v5M12.5 15v-5l2 3 2-3v5',
  percent: 'M5 19L19 5M7.5 9a2 2 0 100-4 2 2 0 000 4zM16.5 19a2 2 0 100-4 2 2 0 000 4z',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5',
}
</script>
<template>
  <svg class="line-icon" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="paths[name] || paths.award" /></svg>
</template>
