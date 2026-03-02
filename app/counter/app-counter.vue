<template>
  <div class="counter-panel">
    <p v-if="error" class="counter-panel__error">
      {{ error }}
    </p>
    <div v-else-if="counter.init.isPending" class="counter-panel__loader" aria-busy="true">
      <span class="counter-panel__spinner" aria-hidden="true" />
      <span>Loading value…</span>
    </div>
    <div v-else class="counter-panel__value">
      Value: {{ counter.count }}
    </div>

    <div class="counter-panel__actions">
      <button
        :disabled="buttonsDisabled"
        @click="counter.increment.exec()"
      >
        + increment
      </button>
      <button
        :disabled="buttonsDisabled"
        @click="counter.decrement.exec()"
      >
        − decrement
      </button>
      <button
        :disabled="buttonsDisabled"
        @click="counter.reset.exec()"
      >
        Reset
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCounter, useUser } from '../dc'

const counter = useCounter()
const user = useUser()

const buttonsDisabled = computed(() =>
  counter.hasPendingActions || user.logout.isPending,
)

const error = computed(() => {
  const err =
    counter.init.error?.cause
    || counter.increment.error?.cause
    || counter.decrement.error?.cause
    || counter.reset.error?.cause
  return err instanceof Error ? err.message : err
})
</script>

<style scoped>
.counter-panel {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-width: 20rem;
}

.counter-panel__value {
  font-weight: 500;
}

.counter-panel__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.counter-panel__actions button {
  padding: 0.35rem 0.75rem;
  cursor: pointer;
}

.counter-panel__actions button:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

.counter-panel__error {
  color: var(--ui-color-error, #c00);
  font-size: 0.875rem;
  margin: 0;
}

.counter-panel__loader {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.counter-panel__spinner {
  width: 1rem;
  height: 1rem;
  border: 2px solid var(--ui-color-border, #e0e0e0);
  border-top-color: var(--ui-color-primary, #333);
  border-radius: 50%;
  animation: counter-panel-spin 0.7s linear infinite;
}

@keyframes counter-panel-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
