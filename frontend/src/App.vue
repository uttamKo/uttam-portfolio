<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue'
import Navbar from '@/components/Navbar.vue'
import { useActiveSection } from '@/composables/useActiveSection'

const { activeSection } = useActiveSection([
  'home',
  'about',
  'experience',
  'projects',
  'skills',
  'education',
  'contact',
])
</script>

<template>
  <div class="flex min-h-screen flex-col bg-canvas text-ink">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-canvas"
    >
      Skip to main content
    </a>

    <Navbar :active-section="activeSection" />

    <main id="main-content" class="flex-1">
      <RouterView />
    </main>

    <AppFooter />
  </div>
</template>
