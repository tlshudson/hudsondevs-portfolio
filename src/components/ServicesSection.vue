<template>
  <section id="servicos" class="py-20">
    <SectionHeading
      :eyebrow="content.ui.services.eyebrow"
      :title="content.ui.services.title"
      :description="content.ui.services.description"
    />

    <ul class="grid gap-4 md:grid-cols-2">
      <li
        v-for="service in content.services"
        :key="service.title"
        class="rounded-xl border border-white/10 bg-surface/80 p-6 transition-colors hover:border-indigo-300/30"
      >
        <component :is="icons[service.icon]" class="h-6 w-6 text-indigo-300" aria-hidden="true" />
        <h3 class="mt-4 text-lg font-semibold text-white">{{ service.title }}</h3>
        <p class="mt-2 text-sm leading-relaxed text-zinc-400">{{ service.text }}</p>
      </li>
    </ul>

    <a
      :href="whatsappUrl(content.whatsappMessage)"
      target="_blank"
      rel="noopener noreferrer"
      class="mt-8 inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-white"
    >
      {{ content.ui.services.cta }}
      <ArrowUpRightIcon class="h-4 w-4" />
    </a>
  </section>
</template>

<script setup>
import {
  ArrowPathIcon,
  ArrowUpRightIcon,
  ChatBubbleLeftRightIcon,
  ServerStackIcon,
  Squares2X2Icon,
} from '@heroicons/vue/24/outline'

import SectionHeading from '@/components/SectionHeading.vue'
import { whatsappUrl } from '@/data/profile'
import { useContent } from '@/i18n'

const content = useContent()

const icons = {
  chat: ChatBubbleLeftRightIcon,
  server: ServerStackIcon,
  refresh: ArrowPathIcon,
  grid: Squares2X2Icon,
}
</script>
