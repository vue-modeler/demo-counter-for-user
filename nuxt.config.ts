// https://nuxt.com/docs/api/configuration/nuxt-config
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  srcDir: 'app',
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Оптимизация для деплоя на Vercel
  nitro: {
    preset: 'vercel',
  },
  experimental: {
    decorators: true,
  },
  typescript: {
    tsConfig: {
      compilerOptions: {
        experimentalDecorators: false,
        emitDecoratorMetadata: false,
      }
    }
  },
  modules: [
    '@nuxt/eslint',
    '@nuxt/content',
    '@nuxtjs/i18n',
  ],
  content: {
    watch: true,
  },
  i18n: {
    locales: [
      { code: 'ru', iso: 'ru-RU', name: 'Русский' },
      { code: 'en', iso: 'en-US', name: 'English' },
    ],
    defaultLocale: 'ru',
    strategy: 'prefix_except_default',
    messages: {
      ru: {
        nav: { home: 'Главная', docs: 'Статья' },
      },
      en: {
        nav: { home: 'Home', docs: 'Article' },
      },
    },
  },
})