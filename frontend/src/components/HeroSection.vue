<script setup lang="ts">
import { ArrowRight, Download, Mail, MapPin } from '@lucide/vue'
import portraitUrl from '@/assets/uttam-portrait.jpg'
import { PROFILE } from '@/data/portfolio'

function scrollToProjects() {
  const el = document.getElementById('projects')
  if (el) {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 76,
      behavior: 'smooth',
    })
  }
}
</script>

<template>
  <section id="home" class="pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pt-20">
    <div class="section-shell">
      <div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
        <!-- Editorial Intro Column -->
        <div class="hero-stagger lg:col-span-7">
          <div class="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-ink-muted">
            <span class="inline-flex items-center gap-1.5 text-ink-secondary">
              <MapPin class="h-3.5 w-3.5 text-accent" />
              {{ PROFILE.location }}
            </span>
            <span aria-hidden="true" class="text-border-strong">/</span>
            <span>{{ PROFILE.title }}</span>
            <span aria-hidden="true" class="text-border-strong">/</span>
            <span class="inline-flex items-center gap-1.5 text-emerald-800">
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
              {{ PROFILE.availability }}
            </span>
          </div>

          <h1
            class="font-serif text-[clamp(2.45rem,5.2vw,4.35rem)] font-normal leading-[1.06] tracking-[-0.025em] text-ink"
          >
            Building <span class="italic text-accent">thoughtful</span> digital products with Python &amp; Vue.
          </h1>

          <p class="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {{ PROFILE.subheadline }}
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              @click.prevent="scrollToProjects"
              class="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-canvas transition-colors duration-150 hover:bg-accent"
            >
              <span>View Projects</span>
              <ArrowRight class="h-4 w-4" />
            </a>

            <a
              :href="PROFILE.cvUrl"
              download="Uttam_Koirala_CV.pdf"
              class="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink"
            >
              <Download class="h-4 w-4 text-ink-secondary" />
              <span>Download CV</span>
            </a>

            <a
              :href="`mailto:${PROFILE.email}`"
              class="editorial-link ml-1 py-1 text-sm font-medium text-ink-secondary"
            >
              <Mail class="h-4 w-4" />
              <span>{{ PROFILE.email }}</span>
            </a>
          </div>

          <!-- Compact Engineering Summary Bar -->
          <dl class="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-6 sm:grid-cols-3">
            <div>
              <dt class="font-mono text-[0.7rem] uppercase tracking-wider text-ink-muted">
                Current Role
              </dt>
              <dd class="mt-1 text-sm font-medium text-ink">
                Full-Stack Dev @ Ambition Guru
              </dd>
            </div>
            <div>
              <dt class="font-mono text-[0.7rem] uppercase tracking-wider text-ink-muted">
                Core Stack
              </dt>
              <dd class="mt-1 text-sm font-medium text-ink">
                Python · FastAPI · Django · Vue
              </dd>
            </div>
            <div class="col-span-2 sm:col-span-1">
              <dt class="font-mono text-[0.7rem] uppercase tracking-wider text-ink-muted">
                Academic Track
              </dt>
              <dd class="mt-1 text-sm font-medium text-ink">
                BSc. CSIT · Tribhuvan Univ.
              </dd>
            </div>
          </dl>
        </div>

        <!-- Portrait Dossier Column -->
        <aside class="hero-stagger lg:col-span-5">
          <div class="mx-auto max-w-sm rounded-xl border border-border bg-surface p-3 shadow-[0_1px_2px_rgba(20,20,19,0.04)] lg:ml-auto lg:mr-0">
            <div class="overflow-hidden rounded-lg bg-surface-muted aspect-[3/4]">
              <img
                :src="portraitUrl"
                alt="Portrait of Uttam Koirala"
                width="864"
                height="1152"
                class="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.015]"
                fetchpriority="high"
              />
            </div>
            <div class="mt-3 flex items-center justify-between gap-3 border-t border-border px-1 pt-3">
              <div>
                <p class="text-sm font-semibold text-ink">{{ PROFILE.name }}</p>
                <p class="text-xs text-ink-muted">Python Backend &amp; Vue Frontend</p>
              </div>
              <div class="flex items-center gap-3 font-mono text-xs text-ink-secondary">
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
                  :href="PROFILE.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="transition-colors hover:text-accent"
                >
                  GitHub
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
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
