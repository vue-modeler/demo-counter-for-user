# Nuxt Todo List

A **Nuxt 4** and **Vue 3** app with a user panel and counter. It uses [Vue Modeler DC](https://github.com/vue-modeler/dc) for domain logic and state, and [Nuxt UI](https://ui.nuxt.com/) for the UI. Set up for deployment on Vercel.

## What's inside

- **User panel** — sign in by name (guest auth) and sign out
- **Counter** — shown after sign-in: increment, decrement, and reset
- **Nuxt Content**, **Nuxt Image**, **Nuxt Scripts** — content, images, and scripts
- **TypeScript** — full typing across the project

## Requirements

- **Node.js** 18+ (20+ recommended)
- **pnpm**

## Run locally

### 1. Clone the repository

```bash
git clone https://github.com/abratko/nuxt-todo-list.git
cd nuxt-todo-list
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Start the dev server

```bash
pnpm dev
```

The app will be available at **http://localhost:3000**.

### 4. Build and preview (optional)

Build for production:

```bash
pnpm build
```

Preview the production build locally:

```bash
pnpm preview
```

## Deployment

The project is configured for **Vercel** (`nitro.preset: 'vercel'` in `nuxt.config.ts`). See [Nuxt — Deployment](https://nuxt.com/docs/getting-started/deployment) for details.

## Documentation

- [Nuxt](https://nuxt.com/docs)
- [Nuxt UI](https://ui.nuxt.com/)
- [Vue Modeler DC](https://github.com/vue-modeler/dc)
