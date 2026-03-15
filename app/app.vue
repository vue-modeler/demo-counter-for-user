<template>
  <div class="app">
    <h1>Демо проект для <a href="https://vue-modeler.github.io/" target="_blank" rel="noopener noreferrer">vue-modeler</a>.
    </h1>
    <p class="app__about">
      2 модели: пользователь и счётчик. Счетчик доступен только для аутентифицированного пользователя. По клику на кнопках пользователь может увеличить, уменьшить или сбросить счётчик.
      Можно смотреть на это как на корзину, с возможностью положить, удалить товар или очистить.
    </p>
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
