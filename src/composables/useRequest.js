import { ref, computed, reactive } from 'vue'

/** Список позиций, собранных в заявку. Хранится до закрытия вкладки.
 *  Без сервера письмо отправляет сам посетитель, поэтому после формы список не очищаем: см. ThanksPage. */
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

/** Черновик контактов: одинаков для всех форм сайта и живёт только в памяти вкладки.
 *  Если почтовая программа не открылась и посетитель вернулся назад, вводить всё заново не нужно. */
const emptyDraft = () => ({ name: '', phone: '', email: '', city: '', clientType: '', /* номер варианта, а не текст: переживает смену языка */ message: '', jobMessage: '' })
export const draft = reactive(emptyDraft())
export const clearDraft = () => Object.assign(draft, emptyDraft())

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
