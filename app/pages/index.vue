<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div class="app">
    <section class="user-section">
      <UserPanel />
    </section>
    <section v-if="!user.isGuest" class="counter-section">
      <AppCounter />
    </section>
  </div>
</template>

<script setup lang="ts">
import { useUser } from '../dc'
import UserPanel from '../user/user-panel.vue'
import AppCounter from '../counter/app-counter.vue'

const user = useUser()
</script>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1rem;
}
.user-section {
  flex-shrink: 0;
}
.counter-section {
  flex: 1;
}
</style>
