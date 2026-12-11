<script setup lang="ts">
import { EXPERIENCES } from '@/data/portfolio'
</script>

<template>
  <section id="experience" class="hairline-rule py-16 sm:py-24">
    <div class="section-shell">
      <div class="max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.14em] text-accent">02 — Experience</p>
        <h2 class="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
          Professional progression across frontend craft and Python backend systems.
        </h2>
      </div>

      <div class="mt-12 divide-y divide-border border-y border-border">
        <article
          v-for="item in EXPERIENCES"
          :key="item.id"
          class="reveal-item grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-10 lg:py-10"
        >
          <!-- Left metadata column -->
          <div class="lg:col-span-4">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-mono text-xs font-medium text-ink-secondary">{{ item.period }}</span>
              <span
                v-if="item.current"
                class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[0.68rem] font-medium text-emerald-800"
              >
                <span class="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                Current
              </span>
            </div>

            <h3 class="mt-2 text-lg font-semibold tracking-tight text-ink">
              {{ item.company }}
            </h3>
            <p class="mt-0.5 text-sm font-medium text-accent">{{ item.role }}</p>
            <p class="mt-2 font-mono text-xs text-ink-muted">
              {{ item.location }} · {{ item.employmentType }}
            </p>
            <p
              v-if="item.contextProject"
              class="mt-1 font-mono text-xs text-ink-secondary"
            >
              Project: {{ item.contextProject }}
            </p>
          </div>

          <!-- Right narrative & responsibilities -->
          <div class="lg:col-span-8">
            <p class="text-[0.975rem] leading-relaxed text-ink">
              {{ item.summary }}
            </p>
            <ul class="mt-4 space-y-2.5">
              <li
                v-for="(bullet, idx) in item.highlights"
                :key="idx"
                class="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
              >
                <span
                  class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>{{ bullet }}</span>
              </li>
            </ul>
            <div class="mt-5 flex flex-wrap gap-1.5">
              <span
                v-for="tech in item.technologies"
                :key="tech"
                class="rounded border border-border bg-surface px-2.5 py-1 font-mono text-[0.72rem] text-ink-secondary"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
