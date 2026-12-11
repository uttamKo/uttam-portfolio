<script setup lang="ts">
import { ArrowUpRight, ExternalLink, FolderGit2, Info } from '@lucide/vue'
import ConnectHubArchitecture from '@/components/ConnectHubArchitecture.vue'
import { PROJECTS } from '@/data/portfolio'

const leadProject = PROJECTS[0]
const secondaryProject = PROJECTS[1]
const supportingProjects = PROJECTS.slice(2)

function statusBadgeClasses(tone: 'active' | 'prototype' | 'archived'): string {
  if (tone === 'active') {
    return 'border-emerald-200 bg-emerald-50 text-emerald-800'
  }
  if (tone === 'prototype') {
    return 'border-blue-200 bg-accent-soft text-accent'
  }
  return 'border-amber-200 bg-amber-50 text-amber-800'
}
</script>

<template>
  <section id="projects" class="hairline-rule py-16 sm:py-24">
    <div class="section-shell">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div class="max-w-2xl">
          <p class="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            03 — Selected Work
          </p>
          <h2 class="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
            Verified full-stack systems, client frontend work, and concept prototypes.
          </h2>
        </div>
        <p class="max-w-xs font-mono text-xs leading-relaxed text-ink-muted">
          Descriptions reflect verified codebases, repositories, and documented internship deliverables.
        </p>
      </div>

      <div class="mt-12 space-y-8">
        <!-- 1. Lead Featured Project: ConnectHub -->
        <article
          class="reveal-item rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-strong sm:p-8 lg:p-10"
        >
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="font-mono text-xs uppercase tracking-wider text-accent">
                Featured · {{ leadProject.category }}
              </span>
              <span
                :class="[
                  'inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] font-medium',
                  statusBadgeClasses(leadProject.statusTone),
                ]"
              >
                {{ leadProject.statusBadge }}
              </span>
            </div>
            <span class="font-mono text-xs text-ink-muted">{{ leadProject.year }}</span>
          </div>

          <div class="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div class="lg:col-span-5">
              <h3 class="font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
                {{ leadProject.title }}
              </h3>
              <p class="mt-1 text-sm font-medium text-ink-secondary">
                {{ leadProject.subtitle }}
              </p>
              <p class="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
                {{ leadProject.summary }}
              </p>

              <p class="mt-4 font-mono text-xs text-ink-muted">
                Role: <span class="text-ink">{{ leadProject.role }}</span>
              </p>

              <ul class="mt-5 space-y-2 border-t border-border pt-4">
                <li
                  v-for="(feature, idx) in leadProject.implementedFeatures.slice(0, 4)"
                  :key="idx"
                  class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                >
                  <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{{ feature }}</span>
                </li>
              </ul>

              <div class="mt-6 flex flex-wrap items-center gap-3">
                <RouterLink
                  :to="`/projects/${leadProject.slug}`"
                  class="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-accent"
                >
                  <span>Case Study</span>
                  <ArrowUpRight class="h-3.5 w-3.5" />
                </RouterLink>

                <a
                  v-for="link in leadProject.links"
                  :key="link.url"
                  :href="link.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-canvas px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
                >
                  <FolderGit2 class="h-3.5 w-3.5 text-ink-muted" />
                  <span>{{ link.label }}</span>
                </a>
              </div>
            </div>

            <div class="space-y-4 lg:col-span-7">
              <ConnectHubArchitecture />

              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tech in leadProject.technologies"
                  :key="tech"
                  class="rounded border border-border bg-canvas px-2.5 py-1 font-mono text-[0.7rem] text-ink-secondary"
                >
                  {{ tech }}
                </span>
              </div>

              <p
                v-if="leadProject.caveatNote"
                class="flex items-start gap-2 rounded-md border border-border bg-surface-muted/70 px-3.5 py-2.5 text-xs leading-relaxed text-ink-muted"
              >
                <Info class="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-secondary" />
                <span>{{ leadProject.caveatNote }}</span>
              </p>
            </div>
          </div>
        </article>

        <!-- 2. Secondary Featured Project with Real Screenshot: Nepal Hydropower GIS -->
        <article
          class="reveal-item rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-strong sm:p-8"
        >
          <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div class="lg:col-span-7">
              <div class="overflow-hidden rounded-lg border border-border bg-[#0f172a]">
                <div class="flex items-center justify-between border-b border-white/10 px-3.5 py-2 font-mono text-[0.68rem] text-slate-300">
                  <span>Finalyear-project · Repository UI Capture</span>
                  <span>FastAPI + Vue 3 + Leaflet</span>
                </div>
                <img
                  v-if="secondaryProject.screenshot"
                  :src="secondaryProject.screenshot"
                  :alt="secondaryProject.screenshotAlt || secondaryProject.title"
                  loading="lazy"
                  width="735"
                  height="394"
                  class="block w-full object-cover object-top"
                />
              </div>
            </div>

            <div class="lg:col-span-5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-mono text-xs uppercase tracking-wider text-accent">
                  {{ secondaryProject.category }}
                </span>
                <span
                  :class="[
                    'inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] font-medium',
                    statusBadgeClasses(secondaryProject.statusTone),
                  ]"
                >
                  {{ secondaryProject.statusBadge }}
                </span>
              </div>

              <h3 class="mt-3 font-serif text-2xl font-normal tracking-tight text-ink">
                {{ secondaryProject.title }}
              </h3>
              <p class="mt-1 text-sm font-medium text-ink-secondary">
                {{ secondaryProject.subtitle }}
              </p>
              <p class="mt-3 text-sm leading-relaxed text-ink-secondary">
                {{ secondaryProject.summary }}
              </p>

              <ul class="mt-4 space-y-2">
                <li
                  v-for="(feature, idx) in secondaryProject.implementedFeatures.slice(0, 3)"
                  :key="idx"
                  class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                >
                  <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{{ feature }}</span>
                </li>
              </ul>

              <div class="mt-4 flex flex-wrap gap-1.5">
                <span
                  v-for="tech in secondaryProject.technologies.slice(0, 7)"
                  :key="tech"
                  class="rounded border border-border bg-canvas px-2 py-0.5 font-mono text-[0.7rem] text-ink-secondary"
                >
                  {{ tech }}
                </span>
              </div>

              <div class="mt-6 flex flex-wrap items-center gap-3">
                <RouterLink
                  :to="`/projects/${secondaryProject.slug}`"
                  class="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-accent"
                >
                  <span>Case Study</span>
                  <ArrowUpRight class="h-3.5 w-3.5" />
                </RouterLink>

                <a
                  v-for="link in secondaryProject.links"
                  :key="link.url"
                  :href="link.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-canvas px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
                >
                  <FolderGit2 class="h-3.5 w-3.5 text-ink-muted" />
                  <span>{{ link.label }}</span>
                </a>
              </div>
            </div>
          </div>
        </article>

        <!-- 3. Supporting Projects Grid (Kanooni Paramarsha & Krishi Guru) -->
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article
            v-for="project in supportingProjects"
            :key="project.slug"
            class="reveal-item flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-strong sm:p-7"
          >
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="font-mono text-xs uppercase tracking-wider text-accent">
                  {{ project.category }}
                </span>
                <span
                  :class="[
                    'inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] font-medium',
                    statusBadgeClasses(project.statusTone),
                  ]"
                >
                  {{ project.statusBadge }}
                </span>
              </div>

              <h3 class="mt-3 font-serif text-2xl font-normal tracking-tight text-ink">
                {{ project.title }}
              </h3>
              <p class="mt-1 text-sm font-medium text-ink-secondary">
                {{ project.subtitle }}
              </p>
              <p class="mt-3 text-sm leading-relaxed text-ink-secondary">
                {{ project.summary }}
              </p>

              <p class="mt-3 font-mono text-xs text-ink-muted">
                Role: <span class="text-ink">{{ project.role }}</span>
              </p>

              <ul class="mt-4 space-y-2 border-t border-border pt-4">
                <li
                  v-for="(feature, idx) in project.implementedFeatures"
                  :key="idx"
                  class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                >
                  <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{{ feature }}</span>
                </li>
              </ul>
            </div>

            <div class="mt-6">
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tech in project.technologies"
                  :key="tech"
                  class="rounded border border-border bg-canvas px-2 py-0.5 font-mono text-[0.7rem] text-ink-secondary"
                >
                  {{ tech }}
                </span>
              </div>

              <p
                v-if="project.caveatNote"
                class="mt-4 flex items-start gap-2 rounded-md border border-border bg-surface-muted/70 px-3 py-2 text-xs leading-relaxed text-ink-muted"
              >
                <Info class="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-secondary" />
                <span>{{ project.caveatNote }}</span>
              </p>

              <div class="mt-5 flex flex-wrap items-center gap-3">
                <RouterLink
                  :to="`/projects/${project.slug}`"
                  class="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-accent"
                >
                  <span>Read Details</span>
                  <ArrowUpRight class="h-3.5 w-3.5" />
                </RouterLink>

                <a
                  v-for="link in project.links"
                  :key="link.url"
                  :href="link.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-canvas px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
                >
                  <ExternalLink v-if="link.kind === 'live'" class="h-3.5 w-3.5 text-accent" />
                  <FolderGit2 v-else class="h-3.5 w-3.5 text-ink-muted" />
                  <span>{{ link.label }}</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
