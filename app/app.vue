<template>
  <div class="root">
    <header class="root__nav">
      <NuxtLink to="/" class="root__link">{{ $t('nav.home') }}</NuxtLink>
      <NuxtLink :to="localePath('/docs')" class="root__link">{{ $t('nav.docs') }}</NuxtLink>
      <template v-if="isDocsPage">
        <span class="root__lang">
          <NuxtLink
            v-for="loc in availableLocales"
            :key="loc.code"
            :to="switchLocalePath(loc.code)"
            class="root__lang-link"
            :class="{ 'root__lang-link_active': currentLocale === loc.code }"
          >
            {{ loc.name }}
          </NuxtLink>
        </span>
      </template>
    </header>
    <main class="root__main">
      <NuxtPage />
    </main>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { locale: currentLocale, locales: availableLocales } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const localePath = useLocalePath()

const isDocsPage = computed(() => route.path.includes('/docs'))
</script>

<style scoped>
.root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.root__nav {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #e0e0e0;
  flex-shrink: 0;
}
.root__link {
  color: #2563eb;
  text-decoration: none;
}
.root__link:hover {
  text-decoration: underline;
}
.root__lang {
  margin-left: auto;
  display: flex;
  gap: 0.5rem;
}
.root__lang-link {
  font-size: 0.9rem;
  color: #64748b;
  text-decoration: none;
}
.root__lang-link:hover,
.root__lang-link_active {
  color: #2563eb;
}
.root__main {
  flex: 1;
}
</style>
