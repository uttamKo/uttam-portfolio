import { onMounted, onUnmounted, ref } from 'vue'

export function useActiveSection(sectionIds: string[]) {
  const activeSection = ref<string>(sectionIds[0] ?? 'home')
  let observer: IntersectionObserver | null = null

  const updateFromScroll = () => {
    const scrollPos = window.scrollY + 140
    let current = sectionIds[0] ?? 'home'

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (!el) continue
      if (el.offsetTop <= scrollPos) {
        current = id
      }
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      current = sectionIds[sectionIds.length - 1] ?? current
    }

    activeSection.value = current
  }

  onMounted(() => {
    observer = new IntersectionObserver(
      () => {
        updateFromScroll()
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: [0, 0.25],
      },
    )

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    window.addEventListener('scroll', updateFromScroll, { passive: true })
    updateFromScroll()
  })

  onUnmounted(() => {
    observer?.disconnect()
    window.removeEventListener('scroll', updateFromScroll)
  })

  return { activeSection }
}
