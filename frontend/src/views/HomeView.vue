<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { onMounted, onUnmounted, ref } from 'vue'
import AboutSection from '@/components/AboutSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import EducationSection from '@/components/EducationSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import GitLabActivitySection from '@/components/GitLabActivitySection.vue'
import HeroSection from '@/components/HeroSection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'

gsap.registerPlugin(ScrollTrigger)

const rootRef = ref<HTMLElement | null>(null)
let gsapCtx: gsap.Context | null = null

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced || !rootRef.value) return

  gsapCtx = gsap.context(() => {
    gsap.from('.hero-stagger', {
      opacity: 0,
      y: 16,
      duration: 0.55,
      stagger: 0.1,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    })

    gsap.utils.toArray<HTMLElement>('.reveal-item').forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 18,
        duration: 0.5,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      })
    })
  }, rootRef.value)
})

onUnmounted(() => {
  gsapCtx?.revert()
})
</script>

<template>
  <div ref="rootRef">
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <ProjectsSection />
    <SkillsSection />
    <GitLabActivitySection />
    <EducationSection />
    <ContactSection />
  </div>
</template>
