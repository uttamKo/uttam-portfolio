<script setup lang="ts">
import { Clock, GraduationCap } from '@lucide/vue'
import { EDUCATION } from '@/data/portfolio'
</script>

<template>
  <section id="education" class="hairline-rule py-16 sm:py-24">
    <div class="section-shell">
      <div class="max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          06 — Education
        </p>
        <h2 class="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
          Academic foundation in computer science.
        </h2>
      </div>

      <div class="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <article
          v-for="edu in EDUCATION"
          :key="edu.id"
          class="reveal-item flex flex-col justify-between rounded-xl border border-border bg-surface p-6 sm:p-7"
        >
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-mono text-xs text-ink-muted">{{ edu.period }}</span>
              <span
                v-if="edu.pendingResult"
                class="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 font-mono text-[0.68rem] font-medium text-amber-800"
              >
                <Clock class="h-3 w-3" />
                Final Result Pending
              </span>
              <span
                v-else
                class="inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas px-2.5 py-0.5 font-mono text-[0.68rem] text-ink-secondary"
              >
                Completed
              </span>
            </div>

            <div class="mt-4 flex items-start gap-3.5">
              <div class="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-canvas text-accent">
                <GraduationCap class="h-5 w-5" />
              </div>
              <div>
                <h3 class="text-lg font-semibold leading-snug text-ink">
                  {{ edu.degree }}
                </h3>
                <p class="mt-1 text-sm font-medium text-ink-secondary">
                  {{ edu.institution }}
                  <span v-if="edu.affiliation" class="text-ink-muted">
                    · {{ edu.affiliation }}
                  </span>
                </p>
                <p class="mt-1 font-mono text-xs text-ink-muted">{{ edu.location }}</p>
              </div>
            </div>
          </div>

          <p class="mt-5 border-t border-border pt-4 text-sm text-ink-secondary">
            {{ edu.statusNote }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>
