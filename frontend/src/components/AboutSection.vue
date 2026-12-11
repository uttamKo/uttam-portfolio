<script setup lang="ts">
import { ABOUT_PARAGRAPHS, PROFILE } from '@/data/portfolio'
</script>

<template>
  <section id="about" class="hairline-rule py-16 sm:py-24">
    <div class="section-shell">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div class="lg:col-span-4">
          <p class="font-mono text-xs uppercase tracking-[0.14em] text-accent">01 — About</p>
          <h2 class="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
            Engineering with clarity and steady iteration.
          </h2>
          <dl class="mt-8 space-y-4 border-t border-border pt-6 text-sm">
            <div class="flex justify-between gap-4">
              <dt class="font-mono text-xs text-ink-muted">Location</dt>
              <dd class="text-right font-medium text-ink">{{ PROFILE.location }}</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="font-mono text-xs text-ink-muted">Degree</dt>
              <dd class="text-right font-medium text-ink">BSc. CSIT (TU)</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="font-mono text-xs text-ink-muted">Primary Focus</dt>
              <dd class="text-right font-medium text-ink">Python APIs &amp; Vue UI</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="font-mono text-xs text-ink-muted">Real-Time</dt>
              <dd class="text-right font-medium text-ink">WebSockets · WebRTC · LiveKit</dd>
            </div>
          </dl>
        </div>

        <div class="space-y-5 text-base leading-[1.78] text-ink-secondary lg:col-span-8 sm:text-[1.0625rem]">
          <p v-for="(paragraph, index) in ABOUT_PARAGRAPHS" :key="index">
            {{ paragraph }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
