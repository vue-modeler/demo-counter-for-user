import { defineContentConfig, defineCollection } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    docs_ru: defineCollection({
      type: 'page',
      source: 'ru/**/*.md',
    }),
    docs_en: defineCollection({
      type: 'page',
      source: 'en/**/*.md',
    }),
  },
})
