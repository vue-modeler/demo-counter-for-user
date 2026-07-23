// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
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
  vite: {
    optimizeDeps: {
      include: [
        '@vue-modeler/di',
        '@vue-modeler/model',
      ]
    }
  },
  modules: [
    '@nuxt/eslint'
  ]
})