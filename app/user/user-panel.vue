<template>
  <div class="user-panel">
    <template v-if="user.isGuest">
      <div class="user-panel__form">
        <label for="user-name">Name</label>
        <input
          id="user-name"
          v-model="name"
          type="text"
          placeholder="Enter name"
          :disabled="user.login.isPending"
        >
    
        <button 
          :disabled="!name.trim() || user.login.isPending"
          @click="onLogin"
        >
          {{ user.login.isPending ? 'Logging in…' : 'Log in' }}
        </button>
    
        <p v-if="user.login.error" class="user-panel__error">
          {{ user.login.error.message }}
        </p>
      </div>
    </template>

    <div v-else class="user-panel__bar">
      <span>Hello, {{ user.name }}</span>
      <button
        :disabled="user.logout.isPending"
        @click="user.logout.exec()"
      >
        {{ user.logout.isPending ? 'Logging out…' : 'Log out' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUser } from '../dc'

const user = useUser()
const name = ref('')

async function onLogin() {
  const value = name.value.trim()
  if (!value) return
  user.login.exec(value)
}
</script>

<style scoped>
.user-panel__form,
.user-panel__bar {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-width: 20rem;
}

.user-panel__bar {
  flex-direction: row;
  align-items: center;
  max-width: none;
}

.user-panel__form label {
  font-weight: 500;
}

.user-panel__form input,
.user-panel__bar button {
  padding: 0.5rem;
}

.user-panel__bar button {
  padding: 0.35rem 0.75rem;
  cursor: pointer;
}

.user-panel__form button {
  padding: 0.5rem 1rem;
  cursor: pointer;
}

.user-panel__form button:disabled,
.user-panel__bar button:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

.user-panel__error {
  color: var(--ui-color-error, #c00);
  font-size: 0.875rem;
  margin: 0;
}
</style>
