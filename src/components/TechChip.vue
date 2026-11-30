<template>
  <li
    class="rounded-md border font-medium transition-colors duration-200"
    :class="[
      size === 'md' ? 'px-3 py-1.5 text-sm' : 'px-2.5 py-1 text-[0.8rem]',
      featured
        ? 'border-indigo-400/40 bg-indigo-400/10 text-indigo-100'
        : 'border-white/10 bg-white/[0.04] text-zinc-200 hover:border-white/25',
    ]"
  >
    <slot />
  </li>
</template>

<script setup>
defineProps({
  featured: { type: Boolean, default: false },
  size: { type: String, default: 'sm', validator: (value) => ['sm', 'md'].includes(value) },
})
</script>
