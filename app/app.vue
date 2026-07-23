<template>
  <div class="app">
    <h1>A demo for <a href="https://vue-modeler.github.io/" target="_blank" rel="noopener noreferrer">vue-modeler</a>.
    </h1>
    
    <div class="app__about">
      
      <p>
        There are two models: user and counter. The counter is available only to authenticated users.
      </p>
      
      <p>
        Enter any name and click the button to log in.
        Login may fail at random — that's intentional for the demo.
        If it fails, just try again.
      </p>

      <p>
        After a successful login, you can use the counter: increase, decrease, or reset it.
        These actions may also fail at random — try again if that happens.
        Think of it as a cart: add items, remove them, or clear it.
      </p>
      
      <p>
        All actions are marked as async to demonstrate the asynchronous nature of the models.
      </p>
    </div>

    <section class="user-section">
      <UserPanel />
    </section>
    <section v-if="!user.isGuest" class="counter-section">
      <AppCounter />
    </section>
  </div>
</template>

<script setup lang="ts">
import { useUser } from './dc'
import UserPanel from './user/user-panel.vue'
import AppCounter from './counter/app-counter.vue'

const user = useUser()
</script>

<style scoped lang="css">
.app {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1rem;
}
.app__about {
  margin: 0 0 0.5rem;
  max-width: 600px;
}

.app__about a {
  color: var(--color-primary, #0ea5e9);
}
.user-section {
  flex-shrink: 0;
}
.counter-section {
  flex: 1;
}
</style>
