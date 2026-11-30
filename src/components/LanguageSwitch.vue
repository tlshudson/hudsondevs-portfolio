<template>
  <div
    role="group"
    :aria-label="content.ui.language"
    class="flex items-center rounded-lg border border-white/15 p-0.5"
  >
    <button
      v-for="option in options"
      :key="option.code"
      type="button"
      :lang="option.lang"
      :aria-label="option.name"
      :aria-pressed="locale === option.code"
      :title="option.name"
      class="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-xs font-medium transition-colors"
      :class="
        locale === option.code
          ? 'bg-indigo-400/15 text-white ring-1 ring-indigo-300/40'
          : 'text-zinc-400 hover:bg-white/5 hover:text-white'
      "
      @click="setLocale(option.code)"
    >
      <svg
        v-if="option.code === 'pt'"
        viewBox="0 0 20 14"
        class="h-3 w-[1.125rem] shrink-0 rounded-[2px]"
        aria-hidden="true"
      >
        <rect width="20" height="14" fill="#009c3b" />
        <polygon points="10,1.6 18.4,7 10,12.4 1.6,7" fill="#ffdf00" />
        <circle cx="10" cy="7" r="3.1" fill="#002776" />
        <path d="M7.1 6.3 Q10 5.6 12.9 7.6" stroke="#fff" stroke-width="0.6" fill="none" />
      </svg>
      <svg
        v-else
        viewBox="0 0 20 14"
        class="h-3 w-[1.125rem] shrink-0 rounded-[2px]"
        aria-hidden="true"
      >
        <rect width="20" height="14" fill="#fff" />
        <rect
          v-for="stripe in 7"
          :key="stripe"
          y="0"
          width="20"
          :height="14 / 13"
          :transform="`translate(0 ${((stripe - 1) * 2 * 14) / 13})`"
          fill="#b22234"
        />
        <rect width="8.6" :height="(14 / 13) * 7" fill="#3c3b6e" />
      </svg>
      {{ option.label }}
    </button>
  </div>
</template>

<script setup>
import { locale, setLocale, useContent } from '@/i18n'

const content = useContent()

const options = [
  { code: 'pt', label: 'PT', lang: 'pt-BR', name: 'Português' },
  { code: 'en', label: 'EN', lang: 'en', name: 'English' },
]
</script>
