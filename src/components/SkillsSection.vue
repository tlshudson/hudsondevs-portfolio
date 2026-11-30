<template>
  <section id="stack" class="py-20">
    <SectionHeading
      :eyebrow="content.ui.skills.eyebrow"
      :title="content.ui.skills.title"
      :description="content.ui.skills.description"
    />

    <div class="rounded-2xl border border-indigo-300/20 bg-indigo-400/[0.04] p-6 md:p-8">
      <h3 class="text-sm font-medium text-indigo-200">{{ content.ui.skills.featured }}</h3>
      <ul class="mt-4 flex flex-wrap gap-2" :aria-label="content.ui.skills.featured">
        <li
          v-for="skill in featuredSkills"
          :key="skill"
          class="rounded-lg border border-indigo-300/30 bg-indigo-400/10 px-3.5 py-1.5 text-sm font-medium text-white"
        >
          {{ skill }}
        </li>
      </ul>
    </div>

    <dl class="mt-6 grid gap-4 md:grid-cols-2">
      <div
        v-for="(group, index) in content.skillGroups"
        :key="group.title"
        class="rounded-xl border border-white/10 bg-surface/80 p-5 transition-colors hover:border-indigo-300/30"
        :class="{ 'md:col-span-2': isLastOdd(index) }"
      >
        <dt class="text-base font-semibold text-white">{{ group.title }}</dt>
        <dd>
          <ul class="mt-4 flex flex-wrap gap-2" :aria-label="group.title">
            <TechChip
              v-for="skill in group.items"
              :key="skill"
              size="md"
              :featured="isFeatured(skill)"
            >
              {{ skill }}
            </TechChip>
          </ul>
        </dd>
      </div>
    </dl>
  </section>
</template>

<script setup>
import SectionHeading from '@/components/SectionHeading.vue'
import TechChip from '@/components/TechChip.vue'
import { featuredSkills } from '@/data/profile'
import { useContent } from '@/i18n'

const content = useContent()

const featured = new Set(featuredSkills)
const isFeatured = (skill) => featured.has(skill)
// An odd last card spans both columns so the grid has no empty slot.
const isLastOdd = (index) => {
  const total = content.value.skillGroups.length
  return total % 2 === 1 && index === total - 1
}
</script>
