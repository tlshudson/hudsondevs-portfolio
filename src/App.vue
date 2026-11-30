<template>
  <HomeView />
</template>

<script setup>
import { syncDocumentLocale } from './i18n'
import HomeView from './views/HomeView.vue'

syncDocumentLocale()
</script>
