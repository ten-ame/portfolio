import { ref, computed, onBeforeUnmount } from 'vue'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * メッセージを1文字ずつ表示する
 * @param {string} text 表示する文章
 * @param {{ speed?: number, delay?: number }} options speed: 1文字の間隔(ms) / delay: 開始までの待ち(ms)
 */
export function useTypewriter(text, { speed = 60, delay = 400 } = {}) {
  const count = ref(0)
  let delayTimer = null
  let tickTimer = null

  const stop = () => {
    clearTimeout(delayTimer)
    clearInterval(tickTimer)
    delayTimer = tickTimer = null
  }

  const start = () => {
    stop()
    if (prefersReducedMotion()) {
      count.value = text.length
      return
    }
    count.value = 0
    delayTimer = setTimeout(() => {
      tickTimer = setInterval(() => {
        count.value++
        if (count.value >= text.length) stop()
      }, speed)
    }, delay)
  }

  const reset = () => {
    stop()
    count.value = 0
  }

  const done = computed(() => count.value >= text.length)

  onBeforeUnmount(stop)

  return { count, done, start, reset }
}
