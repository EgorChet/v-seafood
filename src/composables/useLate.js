import { ref } from 'vue'

/** true после полной загрузки первого экрана: тогда догружаем второй шрифт и логотипы закрытого меню.
 *  Раньше они занимали канал, и основной шрифт заголовка на телефоне появлялся на секунду-полторы позже. */
export const late = ref(false)

export function startLate() {
  const go = () => setTimeout(() => { late.value = true; document.documentElement.classList.add('is-late') }, 150)
  if (document.readyState === 'complete') go()
  else window.addEventListener('load', go, { once: true })
}
