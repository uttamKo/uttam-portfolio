<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { PROFILE } from '@/data/portfolio'

const route = useRoute()
const router = useRouter()
const currentYear = new Date().getFullYear()

const footerLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

async function navigateSection(id: string) {
  if (route.name !== 'home') {
    await router.push({ path: '/', hash: `#${id}` })
    return
  }
  const el = document.getElementById(id)
  if (el) {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 76,
      behavior: 'smooth',
    })
  }
}
</script>

<template>
  <footer class="border-t border-border bg-surface-muted/45 py-10">
    <div class="section-shell flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
      <div>
        <a
          href="#home"
          @click.prevent="navigateSection('home')"
          class="font-serif text-xl font-medium tracking-tight text-ink"
        >
          UK<span class="text-accent">.</span>
        </a>
        <p class="mt-1 font-mono text-xs text-ink-muted">
          &copy; {{ currentYear }} {{ PROFILE.name }} · {{ PROFILE.location }}
        </p>
      </div>

      <nav aria-label="Footer navigation" class="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-ink-secondary">
        <a
          v-for="link in footerLinks"
          :key="link.id"
          :href="`#${link.id}`"
          @click.prevent="navigateSection(link.id)"
          class="transition-colors hover:text-ink"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="flex flex-wrap items-center gap-4 font-mono text-xs text-ink-secondary">
        <a
          :href="`mailto:${PROFILE.email}`"
          class="transition-colors hover:text-accent"
        >
          {{ PROFILE.email }}
        </a>
        <span aria-hidden="true" class="text-border-strong">·</span>
        <a
          :href="PROFILE.gitlab"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors hover:text-accent"
        >
          GitLab
        </a>
        <span aria-hidden="true" class="text-border-strong">·</span>
        <a
          :href="PROFILE.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors hover:text-accent"
        >
          LinkedIn
        </a>
      </div>
    </div>
  </footer>
</template>
