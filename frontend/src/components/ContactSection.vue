<script setup lang="ts">
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from '@lucide/vue'
import { computed, onMounted, reactive, ref } from 'vue'
import { PROFILE } from '@/data/portfolio'
import { ApiError, fetchContactStatus, submitContactForm } from '@/services/api'
import type { ContactStatusResponse } from '@/types/portfolio'

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // honeypot field
})

const fieldErrors = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const submitting = ref(false)
const copiedEmail = ref(false)
const serverStatus = ref<ContactStatusResponse | null>(null)
const submitOutcome = ref<{
  type: 'success' | 'unconfigured' | 'error'
  message: string
} | null>(null)

const mailtoHref = computed(() => {
  const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry')
  const body = encodeURIComponent(
    `${form.message.trim() || ''}\n\n— ${form.name.trim() || ''}${form.email.trim() ? ` (${form.email.trim()})` : ''}`.trim(),
  )
  return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
})

function validateForm(): boolean {
  fieldErrors.name = ''
  fieldErrors.email = ''
  fieldErrors.subject = ''
  fieldErrors.message = ''

  let valid = true

  if (form.name.trim().length < 2) {
    fieldErrors.name = 'Please enter your name (at least 2 characters).'
    valid = false
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(form.email.trim())) {
    fieldErrors.email = 'Please enter a valid email address.'
    valid = false
  }

  if (form.subject.trim().length < 3) {
    fieldErrors.subject = 'Please provide a brief subject (at least 3 characters).'
    valid = false
  }

  if (form.message.trim().length < 10) {
    fieldErrors.message = 'Please share a bit more detail (at least 10 characters).'
    valid = false
  }

  return valid
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(PROFILE.email)
    copiedEmail.value = true
    setTimeout(() => {
      copiedEmail.value = false
    }, 2200)
  } catch {
    window.location.href = `mailto:${PROFILE.email}`
  }
}

async function handleSubmit() {
  submitOutcome.value = null
  if (!validateForm()) return

  submitting.value = true
  try {
    const response = await submitContactForm({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
      website: form.website,
    })

    submitOutcome.value = {
      type: 'success',
      message: response.message,
    }
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''
    form.website = ''
  } catch (err) {
    if (err instanceof ApiError && err.code === 'EMAIL_NOT_CONFIGURED') {
      submitOutcome.value = {
        type: 'unconfigured',
        message:
          'Automated email delivery is not currently configured on this server. Your message was NOT transmitted automatically—please send it directly via your email client below.',
      }
    } else if (err instanceof ApiError && err.status === 429) {
      submitOutcome.value = {
        type: 'error',
        message: err.message,
      }
    } else if (err instanceof ApiError) {
      submitOutcome.value = {
        type: 'error',
        message: err.message,
      }
    } else {
      submitOutcome.value = {
        type: 'error',
        message:
          'Unable to reach the backend contact service right now. Please reach out directly by email.',
      }
    }
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  try {
    serverStatus.value = await fetchContactStatus()
  } catch {
    serverStatus.value = null
  }
})
</script>

<template>
  <section id="contact" class="hairline-rule py-16 sm:py-24">
    <div class="section-shell">
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        <!-- Contact Metadata Column -->
        <div class="lg:col-span-5">
          <p class="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            07 — Contact
          </p>
          <h2 class="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
            Let's discuss engineering roles, research, or software projects.
          </h2>
          <p class="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
            Open to software engineering opportunities, graduate research collaborations, and
            selective full-stack freelance work.
          </p>

          <dl class="mt-8 space-y-4 border-t border-border pt-6 text-sm">
            <div class="flex items-center justify-between gap-3">
              <dt class="inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
                <Mail class="h-3.5 w-3.5 text-accent" />
                Email
              </dt>
              <dd class="flex items-center gap-2">
                <a
                  :href="`mailto:${PROFILE.email}`"
                  class="font-medium text-ink transition-colors hover:text-accent"
                >
                  {{ PROFILE.email }}
                </a>
                <button
                  type="button"
                  class="inline-flex h-7 w-7 items-center justify-center rounded border border-border bg-surface text-ink-muted transition-colors hover:border-ink hover:text-ink"
                  aria-label="Copy email address"
                  @click="copyEmail"
                >
                  <Check v-if="copiedEmail" class="h-3.5 w-3.5 text-emerald-700" />
                  <Copy v-else class="h-3.5 w-3.5" />
                </button>
              </dd>
            </div>

            <div class="flex items-center justify-between gap-3">
              <dt class="inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
                <Phone class="h-3.5 w-3.5 text-accent" />
                Phone
              </dt>
              <dd>
                <a
                  href="tel:+9779861777654"
                  class="font-medium text-ink transition-colors hover:text-accent"
                >
                  {{ PROFILE.phone }}
                </a>
              </dd>
            </div>

            <div class="flex items-center justify-between gap-3">
              <dt class="inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
                <MapPin class="h-3.5 w-3.5 text-accent" />
                Location
              </dt>
              <dd class="font-medium text-ink">{{ PROFILE.location }}</dd>
            </div>
          </dl>

          <div class="mt-6 flex flex-wrap gap-3 border-t border-border pt-6">
            <a
              :href="PROFILE.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
            >
              <span>LinkedIn</span>
              <ArrowUpRight class="h-3.5 w-3.5" />
            </a>
            <a
              :href="PROFILE.gitlab"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
            >
              <span>GitLab</span>
              <ArrowUpRight class="h-3.5 w-3.5" />
            </a>
            <a
              :href="PROFILE.github"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
            >
              <span>GitHub</span>
              <ArrowUpRight class="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <!-- Contact Form Column -->
        <div class="lg:col-span-7">
          <form
            novalidate
            class="rounded-xl border border-border bg-surface p-6 sm:p-8"
            @submit.prevent="handleSubmit"
          >
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
              <h3 class="text-base font-semibold text-ink">Send a direct message</h3>
              <span
                v-if="serverStatus !== null"
                class="font-mono text-[0.7rem]"
                :class="serverStatus.configured ? 'text-emerald-700' : 'text-amber-700'"
              >
                {{
                  serverStatus.configured
                    ? 'SMTP delivery active'
                    : 'SMTP not configured · direct email available'
                }}
              </span>
            </div>

            <!-- Honeypot field for spam prevention -->
            <div class="sr-only" aria-hidden="true">
              <label for="contact-website">Website</label>
              <input
                id="contact-website"
                v-model="form.website"
                type="text"
                name="website"
                tabindex="-1"
                autocomplete="off"
              />
            </div>

            <div class="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label for="contact-name" class="block font-mono text-xs text-ink-secondary">
                  Name <span class="text-accent">*</span>
                </label>
                <input
                  id="contact-name"
                  v-model="form.name"
                  type="text"
                  name="name"
                  required
                  autocomplete="name"
                  placeholder="Your full name"
                  :aria-invalid="Boolean(fieldErrors.name)"
                  :aria-describedby="fieldErrors.name ? 'error-name' : undefined"
                  class="mt-1.5 w-full rounded-lg border border-border-strong bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none"
                />
                <p v-if="fieldErrors.name" id="error-name" class="mt-1.5 text-xs text-red-700">
                  {{ fieldErrors.name }}
                </p>
              </div>

              <div>
                <label for="contact-email" class="block font-mono text-xs text-ink-secondary">
                  Email <span class="text-accent">*</span>
                </label>
                <input
                  id="contact-email"
                  v-model="form.email"
                  type="email"
                  name="email"
                  required
                  autocomplete="email"
                  placeholder="you@example.com"
                  :aria-invalid="Boolean(fieldErrors.email)"
                  :aria-describedby="fieldErrors.email ? 'error-email' : undefined"
                  class="mt-1.5 w-full rounded-lg border border-border-strong bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none"
                />
                <p v-if="fieldErrors.email" id="error-email" class="mt-1.5 text-xs text-red-700">
                  {{ fieldErrors.email }}
                </p>
              </div>
            </div>

            <div class="mt-5">
              <label for="contact-subject" class="block font-mono text-xs text-ink-secondary">
                Subject <span class="text-accent">*</span>
              </label>
              <input
                id="contact-subject"
                v-model="form.subject"
                type="text"
                name="subject"
                required
                placeholder="Role inquiry, collaboration, or project discussion"
                :aria-invalid="Boolean(fieldErrors.subject)"
                :aria-describedby="fieldErrors.subject ? 'error-subject' : undefined"
                class="mt-1.5 w-full rounded-lg border border-border-strong bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none"
              />
              <p v-if="fieldErrors.subject" id="error-subject" class="mt-1.5 text-xs text-red-700">
                {{ fieldErrors.subject }}
              </p>
            </div>

            <div class="mt-5">
              <label for="contact-message" class="block font-mono text-xs text-ink-secondary">
                Message <span class="text-accent">*</span>
              </label>
              <textarea
                id="contact-message"
                v-model="form.message"
                name="message"
                rows="5"
                required
                placeholder="Share a brief overview of what you'd like to discuss..."
                :aria-invalid="Boolean(fieldErrors.message)"
                :aria-describedby="fieldErrors.message ? 'error-message' : undefined"
                class="mt-1.5 w-full resize-y rounded-lg border border-border-strong bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none"
              />
              <p v-if="fieldErrors.message" id="error-message" class="mt-1.5 text-xs text-red-700">
                {{ fieldErrors.message }}
              </p>
            </div>

            <!-- Feedback Banners -->
            <div
              v-if="submitOutcome"
              role="status"
              aria-live="polite"
              :class="[
                'mt-5 rounded-lg border p-4 text-sm leading-relaxed',
                submitOutcome.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : submitOutcome.type === 'unconfigured'
                    ? 'border-amber-200 bg-amber-50 text-amber-950'
                    : 'border-red-200 bg-red-50 text-red-900',
              ]"
            >
              <div class="flex items-start gap-2.5">
                <CheckCircle2
                  v-if="submitOutcome.type === 'success'"
                  class="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                />
                <AlertCircle v-else class="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p>{{ submitOutcome.message }}</p>
                  <a
                    v-if="submitOutcome.type === 'unconfigured'"
                    :href="mailtoHref"
                    class="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-canvas transition-colors hover:bg-accent"
                  >
                    <Mail class="h-3.5 w-3.5" />
                    <span>Open in Email Client ({{ PROFILE.email }})</span>
                  </a>
                </div>
              </div>
            </div>

            <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p class="font-mono text-[0.7rem] text-ink-muted">
                Validated &amp; rate-limited via FastAPI.
              </p>
              <button
                type="submit"
                :disabled="submitting"
                class="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Loader2 v-if="submitting" class="h-4 w-4 animate-spin" />
                <Send v-else class="h-4 w-4" />
                <span>{{ submitting ? 'Sending...' : 'Send Message' }}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
