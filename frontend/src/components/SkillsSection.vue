<script setup lang="ts">
import { SKILL_GROUPS } from '@/data/portfolio'
</script>

<template>
  <section id="skills" class="hairline-rule py-16 sm:py-24">
    <div class="section-shell">
      <div class="max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          04 — Technical Stack
        </p>
        <h2 class="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
          Technologies used across production backends, interfaces, and projects.
        </h2>
      </div>

      <div class="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="group in SKILL_GROUPS"
          :key="group.id"
          class="reveal-item flex flex-col justify-between rounded-xl border border-border bg-surface p-6"
        >
          <div>
            <h3 class="font-mono text-xs uppercase tracking-[0.12em] text-accent">
              {{ group.category }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">
              {{ group.summary }}
            </p>

            <ul class="mt-5 divide-y divide-border border-t border-border">
              <li
                v-for="skill in group.items"
                :key="skill"
                class="flex items-center justify-between py-2.5 text-sm font-medium text-ink"
              >
                <span>{{ skill }}</span>
                <span class="font-mono text-[0.65rem] text-ink-muted" aria-hidden="true">—</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
