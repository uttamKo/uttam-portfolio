<script setup lang="ts">
import { ArrowUpRight, FolderGit2, GitBranch, RefreshCw } from '@lucide/vue'
import { onMounted, ref } from 'vue'
import { PROFILE } from '@/data/portfolio'
import { fetchGitLabProfile } from '@/services/api'
import type { GitLabProfileResponse } from '@/types/portfolio'

const loading = ref(true)
const errorMessage = ref<string | null>(null)
const data = ref<GitLabProfileResponse | null>(null)

function formatDate(iso: string | null): string {
  if (!iso) return 'Date unavailable'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return 'Date unavailable'
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

async function loadGitLab() {
  loading.value = true
  errorMessage.value = null
  try {
    data.value = await fetchGitLabProfile()
  } catch {
    errorMessage.value = 'Unable to reach portfolio API for live GitLab metadata.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  void loadGitLab()
})
</script>

<template>
  <section id="gitlab" class="hairline-rule py-16 sm:py-24">
    <div class="section-shell">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div class="lg:col-span-5">
          <p class="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            05 — GitLab &amp; Public Code
          </p>
          <h2 class="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
            Verified repositories without fabricated activity charts.
          </h2>
          <p class="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
            My GitLab profile (<span class="font-mono text-ink">@uttamkoirala2060</span>) hosts the
            public <span class="font-medium text-ink">Chat-box</span> repository, queried via a
            cached FastAPI endpoint. Additional academic and personal repositories are published on
            GitHub.
          </p>

          <div class="mt-6 flex flex-wrap gap-3">
            <a
              :href="PROFILE.gitlab"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-accent"
            >
              <span>GitLab Profile</span>
              <ArrowUpRight class="h-3.5 w-3.5" />
            </a>
            <a
              :href="PROFILE.github"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
            >
              <span>GitHub Repositories</span>
              <ArrowUpRight class="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div class="lg:col-span-7">
          <div class="rounded-xl border border-border bg-surface p-6">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div class="flex items-center gap-3">
                <div class="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface-muted font-mono text-sm font-semibold text-ink">
                  GL
                </div>
                <div>
                  <p class="text-sm font-semibold text-ink">
                    {{ data?.user.name || PROFILE.name }}
                  </p>
                  <p class="font-mono text-xs text-ink-muted">
                    gitlab.com/{{ data?.user.username || 'uttamkoirala2060' }}
                  </p>
                </div>
              </div>

              <div class="flex items-center gap-2">
                <span
                  v-if="data"
                  class="rounded-full border border-border bg-canvas px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider text-ink-secondary"
                >
                  {{ data.source }}
                </span>
                <button
                  type="button"
                  class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-canvas text-ink-secondary transition-colors hover:border-ink hover:text-ink"
                  aria-label="Refresh GitLab repository status"
                  :disabled="loading"
                  @click="loadGitLab"
                >
                  <RefreshCw :class="['h-3.5 w-3.5', loading && 'animate-spin']" />
                </button>
              </div>
            </div>

            <!-- Loading Skeleton -->
            <div v-if="loading && !data" class="py-6 space-y-3" aria-live="polite">
              <div class="h-5 w-1/3 animate-pulse rounded bg-surface-muted" />
              <div class="h-4 w-2/3 animate-pulse rounded bg-surface-muted" />
            </div>

            <!-- Error Fallback -->
            <div
              v-else-if="errorMessage && !data"
              class="mt-5 rounded-lg border border-border bg-canvas p-4 text-sm text-ink-secondary"
            >
              <p>{{ errorMessage }}</p>
              <a
                :href="PROFILE.gitlab"
                target="_blank"
                rel="noopener noreferrer"
                class="editorial-link mt-2 font-mono text-xs"
              >
                Open https://gitlab.com/uttamkoirala2060
                <ArrowUpRight class="h-3.5 w-3.5" />
              </a>
            </div>

            <!-- Verified Public Repos -->
            <div v-else-if="data" class="mt-5 space-y-4">
              <div
                v-for="repo in data.projects"
                :key="repo.id"
                class="rounded-lg border border-border bg-canvas p-4 transition-colors hover:border-border-strong"
              >
                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <a
                      :href="repo.web_url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-2 text-base font-semibold text-ink transition-colors hover:text-accent"
                    >
                      <FolderGit2 class="h-4 w-4 text-accent" />
                      <span>{{ repo.path_with_namespace }}</span>
                      <ArrowUpRight class="h-3.5 w-3.5" />
                    </a>
                    <p class="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {{
                        repo.description ||
                        'ConnectHub real-time messaging & WebRTC audio platform (Vue 3 frontend + Django Channels backend).'
                      }}
                    </p>
                  </div>
                  <span class="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[0.68rem] uppercase text-ink-muted">
                    {{ repo.visibility }}
                  </span>
                </div>

                <div class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-3 font-mono text-xs text-ink-muted">
                  <span v-if="repo.default_branch" class="inline-flex items-center gap-1.5">
                    <GitBranch class="h-3.5 w-3.5" />
                    branch: {{ repo.default_branch }}
                  </span>
                  <span>Last activity: {{ formatDate(repo.last_activity_at) }}</span>
                </div>
              </div>

              <p v-if="data.note" class="font-mono text-xs text-ink-muted">
                {{ data.note }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
