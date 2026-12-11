import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import ProjectDetailView from '@/views/ProjectDetailView.vue'
import { PROJECTS } from '@/data/portfolio'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: 'Uttam Koirala — Full-Stack Developer (Python & Vue.js)',
        description:
          'Portfolio of Uttam Koirala, a Full-Stack Developer in Kathmandu, Nepal specializing in Python, FastAPI, Django, Vue.js, and real-time systems.',
      },
    },
    {
      path: '/projects/:slug',
      name: 'project-detail',
      component: ProjectDetailView,
      props: true,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 84,
      }
    }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  if (to.name === 'project-detail' && typeof to.params.slug === 'string') {
    const project = PROJECTS.find((p) => p.slug === to.params.slug)
    if (project) {
      document.title = `${project.title} — Uttam Koirala`
      const metaDesc = document.querySelector('meta[name="description"]')
      if (metaDesc) metaDesc.setAttribute('content', project.summary)
      return
    }
  }

  document.title =
    (to.meta.title as string) || 'Uttam Koirala — Full-Stack Developer (Python & Vue.js)'
  const metaDesc = document.querySelector('meta[name="description"]')
  if (metaDesc && typeof to.meta.description === 'string') {
    metaDesc.setAttribute('content', to.meta.description)
  }
})

export default router
