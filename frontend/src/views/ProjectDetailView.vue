<script setup lang="ts">
import { ArrowLeft, ArrowRight, ExternalLink, FolderGit2, Info } from '@lucide/vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ConnectHubArchitecture from '@/components/ConnectHubArchitecture.vue'
import { PROJECTS } from '@/data/portfolio'

const route = useRoute()

const projectIndex = computed(() =>
  PROJECTS.findIndex((item) => item.slug === route.params.slug),
)

const project = computed(() =>
  projectIndex.value >= 0 ? PROJECTS[projectIndex.value] : null,
)

const prevProject = computed(() =>
  projectIndex.value > 0 ? PROJECTS[projectIndex.value - 1] : null,
)

const nextProject = computed(() =>
  projectIndex.value >= 0 && projectIndex.value < PROJECTS.length - 1
    ? PROJECTS[projectIndex.value + 1]
    : null,
)
</script>

<template>
  <section class="py-12 sm:py-20">
    <div class="section-shell">
      <RouterLink
        to="/#projects"
        class="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary transition-colors hover:text-accent"
      >
        <ArrowLeft class="h-3.5 w-3.5" />
        <span>Back to Selected Work</span>
      </RouterLink>

      <div v-if="!project" class="mt-10 rounded-xl border border-border bg-surface p-8">
        <h1 class="font-serif text-3xl text-ink">Project not found</h1>
        <p class="mt-3 text-sm text-ink-secondary">
          The requested project entry could not be located.
        </p>
        <RouterLink
          to="/"
          class="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-canvas hover:bg-accent"
        >
          Return Home
        </RouterLink>
      </div>

      <article v-else class="mt-8">
        <!-- Case Study Header -->
        <header class="border-b border-border pb-8">
          <div class="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span class="uppercase tracking-wider text-accent">{{ project.category }}</span>
            <span aria-hidden="true" class="text-border-strong">·</span>
            <span class="text-ink-muted">{{ project.year }}</span>
            <span aria-hidden="true" class="text-border-strong">·</span>
            <span class="text-ink-secondary">{{ project.statusBadge }}</span>
          </div>

          <h1 class="mt-3 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
            {{ project.title }}
          </h1>
          <p class="mt-2 text-lg text-ink-secondary">{{ project.subtitle }}</p>

          <div class="mt-6 flex flex-wrap items-center gap-3">
            <a
              v-for="link in project.links"
              :key="link.url"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-accent"
            >
              <ExternalLink v-if="link.kind === 'live'" class="h-3.5 w-3.5" />
              <FolderGit2 v-else class="h-3.5 w-3.5" />
              <span>{{ link.label }}</span>
            </a>

            <span class="font-mono text-xs text-ink-muted">
              Role: <strong class="font-medium text-ink">{{ project.role }}</strong>
            </span>
          </div>
        </header>

        <!-- Visual Showcase (Architecture or Screenshot) -->
        <div v-if="project.hasArchitectureDiagram" class="mt-8">
          <ConnectHubArchitecture />
        </div>

        <div
          v-else-if="project.screenshot"
          class="mt-8 overflow-hidden rounded-xl border border-border bg-[#0f172a]"
        >
          <div class="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-xs text-slate-300">
            <span>{{ project.title }} — Repository UI Capture</span>
            <span>Verified Screenshot</span>
          </div>
          <img
            :src="project.screenshot"
            :alt="project.screenshotAlt || project.title"
            class="block w-full object-cover"
          />
        </div>

        <!-- Case Study Body -->
        <div class="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div class="space-y-8 lg:col-span-8">
            <section>
              <h2 class="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                Overview
              </h2>
              <p class="mt-3 text-base leading-relaxed text-ink-secondary">
                {{ project.detailedOverview }}
              </p>
            </section>

            <section>
              <h2 class="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                Architecture &amp; Engineering Notes
              </h2>
              <ul class="mt-3 space-y-3">
                <li
                  v-for="(note, idx) in project.architectureNotes"
                  :key="idx"
                  class="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]"
                >
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{{ note }}</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 class="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                Verified Implemented Features
              </h2>
              <ul class="mt-3 space-y-3">
                <li
                  v-for="(feature, idx) in project.implementedFeatures"
                  :key="idx"
                  class="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]"
                >
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                  <span>{{ feature }}</span>
                </li>
              </ul>
            </section>

            <p
              v-if="project.caveatNote"
              class="flex items-start gap-2.5 rounded-lg border border-border bg-surface p-4 text-xs leading-relaxed text-ink-secondary"
            >
              <Info class="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{{ project.caveatNote }}</span>
            </p>
          </div>

          <aside class="lg:col-span-4">
            <div class="rounded-xl border border-border bg-surface p-6">
              <h2 class="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                Technologies
              </h2>
              <div class="mt-4 flex flex-wrap gap-2">
                <span
                  v-for="tech in project.technologies"
                  :key="tech"
                  class="rounded border border-border bg-canvas px-2.5 py-1 font-mono text-xs text-ink-secondary"
                >
                  {{ tech }}
                </span>
              </div>

              <div class="mt-6 border-t border-border pt-5">
                <h3 class="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                  Project Status
                </h3>
                <p class="mt-1.5 text-sm font-medium text-ink">{{ project.statusBadge }}</p>
              </div>
            </div>
          </aside>
        </div>

        <!-- Prev / Next Case Study Navigation -->
        <nav
          aria-label="Project navigation"
          class="mt-14 flex flex-col justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center"
        >
          <RouterLink
            v-if="prevProject"
            :to="`/projects/${prevProject.slug}`"
            class="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
          >
            <ArrowLeft class="h-4 w-4" />
            <span>Previous: {{ prevProject.title }}</span>
          </RouterLink>
          <span v-else />

          <RouterLink
            v-if="nextProject"
            :to="`/projects/${nextProject.slug}`"
            class="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
          >
            <span>Next: {{ nextProject.title }}</span>
            <ArrowRight class="h-4 w-4" />
          </RouterLink>
        </nav>
      </article>
    </div>
  </section>
</template>
