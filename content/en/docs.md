# OOP for State Management in Vue

## Introduction

There's already [Pinia](https://pinia.vuejs.org/), [Pinia Colada](https://pinia-colada.esm.dev/), [TanStack Query](https://tanstack.com/query/vue) for Vue — why another way to manage state in Vue?

I got tired of writing state-tracking flags for every action and building stores via factory functions like our forefathers did in the early 2000s. I don't want to learn another reactivity system like MobX either.

I want to use what's already there: Vue reactivity everywhere, classes, methods. I want to use classic patterns: SOLID, DDD, etc. I want Actions or queries to track and report their own state. I want to focus on business logic and write less boilerplate. I want to create reactive objects dynamically that can manage their own state changes, and share or pass those objects where needed.

This is possible — here's how it works with an example.

## Task

The example is deliberately simple: two models, User and Counter. The counter is only available to an authenticated user. The user can increment, decrement, or reset the counter via buttons. We'll slow down the clicks so you can see form and counter state change.

You can think of it as a cart: add, remove, or clear items.

In this small example we'll have:

1. Tracking and displaying state for each Action;
2. Class-based models;
3. Reusing models across components;
4. One model depending on another;
5. Separation into domains and layers;
6. Dependency injection and inversion.

No new frameworks, architecture, or complex APIs are required. Everything stays close to standard TypeScript and Vue.

The example is built with Nuxt and Vue 3. For models, reuse, and the rest we use [vue-modeler](https://vue-modeler.github.io/). vue-modeler makes the above straightforward.

* [Demo site](https://demo-counter-for-user.vercel.app)
* [Demo repo](https://github.com/vue-modeler/demo-counter-for-user)
* [vue-modeler docs](https://vue-modeler.github.io/)

## Login form

We'll start with a Vue component to see the benefits right away.

The user panel shows either a login form or a greeting. The template has many elements and conditions that control the UI, but the script has no extra variables. All conditions use state directly from actions — no need for extra computed properties.

The code is very readable. `user.login.exec(value)`, `user.login.isPending`, `user.login.error` are self-explanatory and consistent across the project.

Getting the user looks like a normal composable.

```vue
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
```

The counter component is similar:

```vue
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

const error = computed(() => counter.init.error?.cause
  || counter.increment.error?.cause
  || counter.decrement.error?.cause
  || counter.reset.error?.cause
)
</script>
```

Note: `counter.hasPendingActions` is a built-in ProtoModel property that is `true` when any model action is running. No need to check each action separately.

## Model class

The model class is a plain class extending ProtoModel. Methods that mutate state are wrapped with the `action` decorator.

ProtoModel makes the class instance a reactive object; the decorator turns methods into objects on the instance. Those objects are Actions.

An Action is a first-class object that holds the operation to change model state, with methods to control execution and properties for execution state.

You can't call an Action as a function from outside the class, so it has an `exec` method that keeps the original method signature.

If you need to observe an action from inside the model class, you get it as an object. See [here](https://vue-modeler.github.io/ru/guides/action.html). Otherwise usage is the same.

TypeScript types and IDE hints still work. The IDE suggests properties and methods correctly, and navigation works, unlike with Pinia.

An Action never throws. It catches errors and stores them in `error` as an [ActionError](https://vue-modeler.github.io/ru/api/action-error.html). That gives a single, consistent error handling path between the model and the UI.

Full User model:

```typescript
import { ProtoModel, action } from '@vue-modeler/model'

interface ApiService {
  login: (name: string) => Promise<string>
  logout: () => Promise<void>
}

export class User extends ProtoModel {
  protected _jwt = ''
  protected _name= ''

  constructor(
    private apiService: ApiService,
  ) {
    super()
  }

  get name(): string {
    return this._name
  }

  get isGuest(): boolean {
    return !this._jwt
  }

  @action async login(name: string): Promise<void> {
    this._jwt = await this.apiService.login(name)
    this._name = name
  }

  @action async logout(): Promise<void> {
    await this.apiService.logout()
    this._jwt = ''
    this._name = ''
  }
}
```

Result:

* Track execution status without extra code.
* Blocking and canceling Actions are built-in.
* Actions and error handling are consistent and predictable.
* Business logic only contains state-changing logic.
* Execution status and errors are Action properties.
* Less code than with other approaches.

## Creating the user instance

To get a model you create an instance. Each class has a static `model` method (from ProtoModel). Its signature matches the constructor. Type checking works as usual.

```typescript
import { User } from './user/user'
import { apiService as userApiService } from './user/api-service'

const user = User.model(userApiService)
```

`User.model(...)` creates `new User(apiService)` and wraps the instance in `shallowReactive` for Vue. This is the right way to create a model instance. You can add your own static constructors.

## Reuse

The model is only responsible for state. A container handles reuse and lifecycle (single responsibility).

To reuse a model, register it in the container:

```typescript
import { provider } from '@vue-modeler/dc'
import { User } from './user/user'
import { apiService as userApiService } from './user/api-service'

export const useUser = provider(() => User.model(userApiService))
```

You get a provider function `useUser()`. Use it in UI components and other factories. It always returns the same instance. Changing state in one place updates everywhere.

The container creates the model once on first use. It tracks usage and disposes the model when unused, calling its destructor (from ProtoModel). You can also create permanent models that outlive usage.

```vue
<!-- app.vue -->
<script setup lang="ts">
import { useUser } from './dc'

const user = useUser()
</script>
```

```vue
<!-- counter/app-counter.vue -->
<script setup lang="ts">
import { useCounter, useUser } from '../dc'

const counter = useCounter()
const user = useUser()
</script>
```

More in the [dependency container docs](https://vue-modeler.github.io/ru/guides/).

## Layering

Defining the model as a class keeps business logic in one file and pushes data fetching, sending, and presentation elsewhere. You get clear layers: business logic, infrastructure, and presentation.

Project structure:

```
app/
├── dc.ts                     # container: model registration and wiring
├── app.vue                   # root component (presentation)
├── user/
│   ├── user.ts               # model (business logic)
│   ├── user-panel.vue        # component (presentation)
│   └── api-service.ts        # service (infrastructure)
└── counter/
    ├── counter.ts            # model (business logic)
    ├── app-counter.vue       # component (presentation)
    └── api-service.ts        # service (infrastructure)
```

Each domain (user, counter) has three layers:

- **model** (`user.ts`, `counter.ts`) — business logic and state;
- **presentation** (`user-panel.vue`, `app-counter.vue`) — UI;
- **infrastructure** (`api-service.ts`) — external world (API, storage).

## Injection

Counter depends on the API and on User — dependencies across domains and layers. We define all dependencies via interfaces. The model file has no direct imports, only interfaces. The model doesn't know about other domains or layers and is easy to reuse.

Counter depends on `ApiService` and `User`, both defined as interfaces in the file:

```typescript
import { ProtoModel, action } from '@vue-modeler/model'
import type { ShallowReactive } from 'vue'

interface ApiService {
  init: () => Promise<number>
  inc: (currentCount: number) => Promise<number>
  dec: (currentCount: number) => Promise<number>
}

interface User {
  isGuest: boolean
}

export class Counter extends ProtoModel {
  protected _count = 0

  constructor(
    private apiService: ApiService,
    private user: ShallowReactive<User>
  ) {
    super()
    // ...
  }

  // ...
}
```

Counter doesn't import the `User` class or know about a concrete `apiService`. Dependencies are passed via the constructor. You register a factory in the container; it gets dependencies via provider functions and passes them into the model:

```typescript
import { provider } from '@vue-modeler/dc'
import { Counter } from './counter/counter'
import { apiService as counterApiService } from './counter/api-service'
import { User } from './user/user'
import { apiService as userApiService } from './user/api-service'

export const useUser = provider(() => User.model(userApiService))
export const useCounter = provider(() => Counter.model(counterApiService, useUser()))
```

`useUser()` inside the `useCounter` factory is the same User instance used in components. Boundaries are defined by interfaces. The project gets a clear domain and layer structure and better DX.

## Dependent state

Counter initializes when the user is logged in. To do that:

1. Pass User as a dependency to Counter's constructor.
2. Watch `user.isGuest` with `this.watch`.
3. In the watcher, call the Action.

```typescript
export class Counter extends ProtoModel {
  protected _count = 0

  constructor(
    private apiService: ApiService,
    private user: ShallowReactive<User>
  ) {
    super()

    this.watch(
      () => this.user.isGuest,
      (isGuest: boolean) => {
        if (isGuest) {
          this.reset()
          return
        }

        this.init()
      },
      { immediate: true }
    )
  }

  @action async init(): Promise<void> {
    this._count = await this.apiService.init()
  }
  
  ...
}
```

When the user logs in (`isGuest` becomes `false`), Counter loads the initial value via `this.init()`. When the user logs out, the counter is reset via `this.reset()`. Use `this.watch`, not Vue's `watch`. See [Watchers](https://vue-modeler.github.io/ru/guides/model.html).

## Testing

The model is a plain class instance. Dependencies are injected via the constructor. Unit testing is straightforward. Remember the instance is reactive and use `nextTick` when needed.

```typescript
import { nextTick } from 'vue'
import { User } from './user'

const mockApiService = {
  login: async (name: string) => 'mock-jwt-token',
  logout: async () => {},
}

const user = User.model(mockApiService)

// before login
console.assert(user.isGuest === true)

await user.login.exec('Alice')
await nextTick()

console.assert(user.isGuest === false)
console.assert(user.name === 'Alice')

const failApiService = {
  login: async () => { throw new Error('fail') },
  logout: async () => {},
}

const failUser = User.model(failApiService)
await failUser.login.exec('Bob')
await nextTick()

console.assert(failUser.login.error !== null)
console.assert(failUser.isGuest === true)
```

Mock dependencies via the constructor — no magic helpers, DI frameworks, or global state.

## Summary

Even in this small example we get:

1. Much less code: no boilerplate, no extra computed properties;
2. Clear domain and layer boundaries in structure and semantics;
3. Loose coupling via interfaces and dependency injection;
4. Automatic adherence to clean code practices;
5. Consistent error handling;
6. Standard testing;
7. Uniform Action usage across the codebase.

Less obvious benefits:

1. An Action is a first-class object that keeps the model context. It can be passed around and used separately from the model.
2. Model state lives in an object, not a store. Objects can be created at runtime and passed anywhere.

This supports patterns like CommandExecutor, Repository, etc. The code stays consistent and is easier to maintain and to use with AI tools.
