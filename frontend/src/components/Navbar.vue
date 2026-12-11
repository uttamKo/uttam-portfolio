<script setup lang="ts">
import { Menu, X } from '@lucide/vue'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { PROFILE } from '@/data/portfolio'

const props = defineProps<{
  activeSection?: string
}>()

const route = useRoute()
const router = useRouter()
const mobileOpen = ref(false)
const scrolled = ref(false)

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

const isHome = computed(() => route.name === 'home')

function isActive(id: string): boolean {
  if (!isHome.value) {
    return id === 'projects' && route.name === 'project-detail'
  }
  return props.activeSection === id
}

async function navigateToSection(id: string) {
  mobileOpen.value = false
  if (!isHome.value) {
    await router.push({ path: '/', hash: `#${id}` })
    return
  }
  const el = document.getElementById(id)
  if (el) {
    const top = id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY - 76
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

function handleScroll() {
  scrolled.value = window.scrollY > 12
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && mobileOpen.value) {
    mobileOpen.value = false
  }
}

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  },
)

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header
    :class="[
      'sticky top-0 z-50 transition-colors duration-200',
      scrolled || mobileOpen
        ? 'border-b border-border bg-canvas/92 backdrop-blur-md'
        : 'border-b border-transparent bg-canvas/80 backdrop-blur-sm',
    ]"
  >
    <nav
      aria-label="Primary navigation"
      class="section-shell flex h-[4.5rem] items-center justify-between gap-4"
    >
      <a
        href="#home"
        @click.prevent="navigateToSection('home')"
        class="inline-flex items-baseline gap-0.5 font-serif text-2xl font-medium tracking-tight text-ink transition-colors hover:text-accent"
        :aria-label="`${PROFILE.name} — Home`"
      >
        <span>UK</span><span class="text-accent">.</span>
      </a>

      <ul class="hidden items-center gap-6 lg:flex">
        <li v-for="item in navItems" :key="item.id">
          <a
            :href="`#${item.id}`"
            @click.prevent="navigateToSection(item.id)"
            :aria-current="isActive(item.id) ? 'page' : undefined"
            :class="[
              'relative py-1 text-[0.875rem] font-medium transition-colors duration-150',
              isActive(item.id)
                ? 'text-ink'
                : 'text-ink-muted hover:text-ink',
            ]"
          >
            {{ item.label }}
            <span
              v-if="isActive(item.id)"
              class="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-accent"
              aria-hidden="true"
            />
          </a>
        </li>
      </ul>

      <div class="flex items-center gap-3">
        <a
          href="#contact"
          @click.prevent="navigateToSection('contact')"
          class="hidden items-center gap-2 rounded-full border border-ink bg-ink px-4 py-2 text-xs font-semibold tracking-wide text-canvas transition-colors duration-150 hover:border-accent hover:bg-accent sm:inline-flex"
        >
          Let's Talk
        </a>

        <button
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-ink transition-colors hover:border-border-strong lg:hidden"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-nav-drawer"
          :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" class="h-5 w-5" />
          <Menu v-else class="h-5 w-5" />
        </button>
      </div>
    </nav>

    <!-- Mobile Navigation Drawer -->
    <div
      v-if="mobileOpen"
      id="mobile-nav-drawer"
      class="border-t border-border bg-canvas px-5 pb-6 pt-4 lg:hidden"
    >
      <ul class="flex flex-col gap-1">
        <li v-for="item in navItems" :key="item.id">
          <a
            :href="`#${item.id}`"
            @click.prevent="navigateToSection(item.id)"
            :class="[
              'flex items-center justify-between rounded-md px-3 py-2.5 text-base font-medium transition-colors',
              isActive(item.id)
                ? 'bg-surface text-accent'
                : 'text-ink-secondary hover:bg-surface-muted hover:text-ink',
            ]"
          >
            <span>{{ item.label }}</span>
            <span v-if="isActive(item.id)" class="h-1.5 w-1.5 rounded-full bg-accent" />
          </a>
        </li>
      </ul>
      <div class="mt-4 border-t border-border pt-4">
        <a
          href="#contact"
          @click.prevent="navigateToSection('contact')"
          class="flex w-full items-center justify-center rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-accent"
        >
          Let's Talk
        </a>
      </div>
    </div>
  </header>
</template>
