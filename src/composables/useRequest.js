import { ref, computed } from 'vue'

/** Список позиций, собранных в заявку. Хранится до закрытия вкладки. */
const KEY = 'request_v1'
const items = ref([]) // [{ id, title }]
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(items.value)) } catch { /* хранилище недоступно */ } }

/** Вызывается после гидратации, чтобы разметка сервера и клиента совпадала. */
export function restoreRequest() {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) || '[]')
    if (Array.isArray(v)) items.value = v.filter((x) => x && x.id && x.title)
  } catch { /* повреждённые данные игнорируем */ }
}

export function useRequest() {
  const has = (id) => items.value.some((x) => x.id === id)
  const remove = (id) => { items.value = items.value.filter((x) => x.id !== id); save() }
  const toggle = (id, title) => {
    if (has(id)) return remove(id)
    items.value = [...items.value, { id, title }]
    save()
  }
  const clear = () => { items.value = []; save() }
  return { items, count: computed(() => items.value.length), has, remove, toggle, clear }
}
