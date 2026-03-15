<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <article class="docs">
    <div v-if="pending" class="docs__loading">Loading…</div>
    <ContentRenderer
      v-else-if="doc"
      :value="doc"
      class="docs__content content-prose"
    />
    <p v-else class="docs__error">Article not found.</p>
  </article>
</template>

<script setup lang="ts">
const { locale } = useI18n()

const collection = computed(() => `docs_${locale.value}` as 'docs_ru' | 'docs_en')

const { data: doc, pending } = await useAsyncData(
  () => `docs-${locale.value}`,
  () => queryCollection(collection.value).path(`/${locale.value}/docs`).first(),
  {
    watch: [locale],
    ...(import.meta.dev && { getCachedData: () => undefined }),
  },
)
</script>

<style scoped>
.docs {
  max-width: 48rem;
  margin: 0 auto;
  padding: 1.5rem 1rem;
}
.docs__loading,
.docs__error {
  color: #64748b;
}
</style>

<style>
.content-prose :deep(h1) {
  font-size: 1.875rem;
  margin-bottom: 1rem;
}
.content-prose :deep(h2) {
  font-size: 1.5rem;
  margin-top: 2rem;
  margin-bottom: 0.75rem;
}
.content-prose :deep(p) {
  margin-bottom: 0.75rem;
  line-height: 1.6;
}
.content-prose :deep(ul) {
  margin: 0.75rem 0;
  padding-left: 1.5rem;
}
.content-prose :deep(pre) {
  overflow-x: auto;
  padding: 1rem;
  background: #f1f5f9;
  border-radius: 0.5rem;
  margin: 1rem 0;
  font-size: 0.875rem;
}
.content-prose :deep(code) {
  font-size: 0.9em;
  background: #e2e8f0;
  padding: 0.15em 0.35em;
  border-radius: 0.25rem;
}
.content-prose :deep(pre code) {
  background: none;
  padding: 0;
}
.content-prose :deep(a) {
  color: #2563eb;
  text-decoration: none;
}
.content-prose :deep(a:hover) {
  text-decoration: underline;
}
</style>
