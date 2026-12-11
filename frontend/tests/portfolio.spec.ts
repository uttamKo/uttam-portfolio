import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import App from '@/App.vue'
import ContactSection from '@/components/ContactSection.vue'
import GitLabActivitySection from '@/components/GitLabActivitySection.vue'
import { PROJECTS } from '@/data/portfolio'
import HomeView from '@/views/HomeView.vue'
import ProjectDetailView from '@/views/ProjectDetailView.vue'

function makeRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: HomeView },
      { path: '/projects/:slug', name: 'project-detail', component: ProjectDetailView, props: true },
    ],
  })
}

describe('Uttam Koirala Portfolio UI', () => {
  beforeEach(() => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))

    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    )

    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input)
        if (url.endsWith('/api/gitlab/profile')) {
          return new Response(
            JSON.stringify({
              source: 'live',
              fetched_at: '2026-12-11T04:00:00Z',
              user: {
                username: 'uttamkoirala2060',
                name: 'Uttam Koirala',
                web_url: 'https://gitlab.com/uttamkoirala2060',
                avatar_url: null,
              },
              projects: [
                {
                  id: 81120172,
                  name: 'Chat-box',
                  path_with_namespace: 'uttamkoirala2060/chat-box',
                  description: null,
                  web_url: 'https://gitlab.com/uttamkoirala2060/chat-box',
                  default_branch: 'main',
                  visibility: 'public',
                  topics: [],
                  last_activity_at: '2026-04-21T05:53:01.029Z',
                  created_at: '2026-04-08T10:32:53.705Z',
                },
              ],
              note: null,
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          )
        }
        if (url.endsWith('/api/contact/status')) {
          return new Response(
            JSON.stringify({
              configured: false,
              recipient_email: 'uttamkoirala2060@gmail.com',
              rate_limit_max_requests: 5,
              rate_limit_window_seconds: 900,
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          )
        }
        return new Response('{}', { status: 404 })
      }),
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('renders verified identity, navigation, experience, education, and dynamic year', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const router = makeRouter()
    await router.push('/')
    await router.isReady()

    const wrapper = mount(App, {
      global: { plugins: [router] },
    })
    await flushPromises()

    const text = wrapper.text()
    expect(text).toContain('UK.')
    expect(text).toContain('Uttam Koirala')
    expect(text).toContain('Ambition Guru')
    expect(text).toContain('Ecomma FZCO')
    expect(text).toContain('Edit Enterprises')
    expect(text).toContain('8th semester examinations completed')
    expect(text).toContain('Final Result Pending')
    expect(text).toContain(String(new Date().getFullYear()))
    expect(text).not.toContain('AgroInsight')
    expect(text.toLowerCase()).not.toContain('trainee')

    const navToggle = wrapper.get('button[aria-controls="mobile-nav-drawer"]')
    expect(navToggle.attributes('aria-expanded')).toBe('false')
    await navToggle.trigger('click')
    expect(navToggle.attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('#mobile-nav-drawer').exists()).toBe(true)

    expect(errorSpy).not.toHaveBeenCalled()
  })

  it('navigates cleanly through all verified project detail routes', async () => {
    const router = makeRouter()
    for (const proj of PROJECTS) {
      await router.push(`/projects/${proj.slug}`)
      await router.isReady()
      const wrapper = mount(ProjectDetailView, {
        global: { plugins: [router] },
      })
      await flushPromises()
      expect(wrapper.text()).toContain(proj.title)
      expect(wrapper.text()).toContain(proj.role)
    }
  })

  it('displays live GitLab repository metadata from backend API', async () => {
    const wrapper = mount(GitLabActivitySection)
    await flushPromises()
    expect(wrapper.text()).toContain('uttamkoirala2060/chat-box')
    expect(wrapper.text()).toContain('live')
  })

  it('validates contact form and handles unconfigured SMTP honestly with mailto fallback', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input)
        if (url.endsWith('/api/contact/status')) {
          return new Response(
            JSON.stringify({
              configured: false,
              recipient_email: 'uttamkoirala2060@gmail.com',
              rate_limit_max_requests: 5,
              rate_limit_window_seconds: 900,
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          )
        }
        if (url.endsWith('/api/contact') && init?.method === 'POST') {
          return new Response(
            JSON.stringify({
              detail: {
                code: 'EMAIL_NOT_CONFIGURED',
                message: 'SMTP email integration is not configured on this server.',
                recipient_email: 'uttamkoirala2060@gmail.com',
              },
            }),
            { status: 503, headers: { 'Content-Type': 'application/json' } },
          )
        }
        return new Response('{}', { status: 404 })
      }),
    )

    const wrapper = mount(ContactSection)
    await flushPromises()

    // Empty submit triggers client validation errors
    await wrapper.get('form').trigger('submit')
    expect(wrapper.text()).toContain('Please enter your name')
    expect(wrapper.text()).toContain('Please enter a valid email address')

    // Valid submit hits backend 503 and displays honest mailto fallback
    await wrapper.get('#contact-name').setValue('Dr. Maya Sharma')
    await wrapper.get('#contact-email').setValue('maya@university.edu')
    await wrapper.get('#contact-subject').setValue('Graduate Research Inquiry')
    await wrapper.get('#contact-message').setValue('We would like to invite you for an interview.')
    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(wrapper.text()).toContain('NOT transmitted automatically')
    expect(wrapper.get('a[href^="mailto:uttamkoirala2060@gmail.com"]').exists()).toBe(true)
  })
})
