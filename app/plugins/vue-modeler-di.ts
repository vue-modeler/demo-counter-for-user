import { vueModelerDc } from '@vue-modeler/di'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(vueModelerDc)
})
