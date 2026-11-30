<template>
  <section id="projetos" class="py-20">
    <SectionHeading
      :eyebrow="content.ui.projects.eyebrow"
      :title="content.ui.projects.title"
      :description="content.ui.projects.description"
    />

    <div class="space-y-6">
      <article
        v-for="project in content.projects"
        :key="project.title"
        class="grid overflow-hidden rounded-2xl border border-white/10 bg-surface/80 md:grid-cols-[1.35fr_1fr]"
      >
        <div class="flex flex-col p-6 md:p-8">
          <p class="font-mono text-xs tracking-widest text-indigo-300 uppercase">
            {{ project.sector }}
          </p>
          <h3 class="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">
            {{ project.title }}
          </h3>
          <p class="mt-4 leading-relaxed text-zinc-300">{{ project.description }}</p>
          <p class="mt-4 text-sm leading-relaxed text-zinc-400">
            <span class="font-semibold text-white">{{ content.ui.projects.role }}:</span>
            {{ project.role }}
          </p>
          <ul class="mt-6 flex flex-wrap gap-1.5" :aria-label="content.ui.technologies">
            <TechChip v-for="tech in project.stack" :key="tech">{{ tech }}</TechChip>
          </ul>
          <a
            v-if="project.repository"
            :href="project.repository"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-8 inline-flex items-center gap-2 self-start rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-indigo-300/60 hover:bg-indigo-400/10 active:scale-[0.98]"
          >
            <BrandIcon name="github" class="h-4 w-4" />
            {{ content.ui.projects.viewCode }}
          </a>
        </div>

        <div class="border-t border-white/10 bg-ink/80 p-6 md:border-t-0 md:border-l md:p-8">
          <div class="flex gap-1.5" aria-hidden="true">
            <span class="h-2.5 w-2.5 rounded-full bg-zinc-700"></span>
            <span class="h-2.5 w-2.5 rounded-full bg-zinc-700"></span>
            <span class="h-2.5 w-2.5 rounded-full bg-zinc-700"></span>
          </div>
          <h4 class="mt-5 font-mono text-xs tracking-widest text-zinc-500 uppercase">
            {{ content.ui.projects.highlights }}
          </h4>
          <ul class="mt-3 space-y-2.5 font-mono text-sm leading-relaxed text-zinc-300">
            <li v-for="item in project.highlights" :key="item" class="flex gap-2.5">
              <span class="text-indigo-300" aria-hidden="true">▸</span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </article>
    </div>

    <a
      :href="contacts.github"
      target="_blank"
      rel="noopener noreferrer"
      class="mt-8 inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-white"
    >
      {{ content.ui.projects.more }}
      <ArrowUpRightIcon class="h-4 w-4" />
    </a>
  </section>
</template>

<script setup>
import { ArrowUpRightIcon } from '@heroicons/vue/24/outline'

import BrandIcon from '@/components/BrandIcon.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import TechChip from '@/components/TechChip.vue'
import { contacts } from '@/data/profile'
import { useContent } from '@/i18n'

const content = useContent()
</script>
