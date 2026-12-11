<script setup lang="ts">
import { ArrowLeftRight, Database, Lock, Radio, Server } from '@lucide/vue'
</script>

<template>
  <div
    class="rounded-lg border border-border bg-canvas p-4 sm:p-5"
    aria-label="ConnectHub system architecture overview"
  >
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
      <span class="font-mono text-[0.7rem] uppercase tracking-wider text-ink-muted">
        Verified System Architecture
      </span>
      <span class="font-mono text-[0.7rem] text-accent">
        ASGI · Channels · WebRTC P2P
      </span>
    </div>

    <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
      <!-- Client Tier -->
      <div class="rounded-md border border-border bg-surface p-3.5">
        <div class="flex items-center gap-2 text-xs font-semibold text-ink">
          <Radio class="h-3.5 w-3.5 text-accent" />
          <span>Vue 3 SPA Client</span>
        </div>
        <ul class="mt-2.5 space-y-1.5 font-mono text-[0.7rem] text-ink-secondary">
          <li>· #Global &amp; 1-to-1 DM Views</li>
          <li>· MediaRecorder Voice Notes</li>
          <li>· Canvas Audio Visualizers</li>
          <li>· RTCPeerConnection (Audio)</li>
        </ul>
      </div>

      <!-- Transport & Signaling -->
      <div class="rounded-md border border-accent/25 bg-accent-soft/60 p-3.5">
        <div class="flex items-center gap-2 text-xs font-semibold text-ink">
          <ArrowLeftRight class="h-3.5 w-3.5 text-accent" />
          <span>Protocol &amp; Auth Layer</span>
        </div>
        <ul class="mt-2.5 space-y-1.5 font-mono text-[0.7rem] text-ink-secondary">
          <li class="flex items-center gap-1.5">
            <Lock class="h-3 w-3 shrink-0 text-accent" />
            <span>SimpleJWT + WS Middleware</span>
          </li>
          <li>· ws/chat/ ASGI Socket</li>
          <li>· SDP Offer/Answer/ICE Relay</li>
          <li>· REST Media &amp; Forward API</li>
        </ul>
      </div>

      <!-- Django Channels Backend -->
      <div class="rounded-md border border-border bg-surface p-3.5">
        <div class="flex items-center gap-2 text-xs font-semibold text-ink">
          <Server class="h-3.5 w-3.5 text-accent" />
          <span>Django + Daphne</span>
        </div>
        <ul class="mt-2.5 space-y-1.5 font-mono text-[0.7rem] text-ink-secondary">
          <li>· user_&lt;name&gt; &amp; global_chat</li>
          <li>· Presence &amp; Typing Broadcast</li>
          <li>· Sent / Delivered / Seen Ticks</li>
          <li class="flex items-center gap-1.5">
            <Database class="h-3 w-3 shrink-0 text-ink-muted" />
            <span>Message &amp; Media Models</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
