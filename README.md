# Demo of using [vue-modeler](https://vue-modeler.github.io/)

This project demonstrates the core features of [Vue Modeler](https://vue-modeler.github.io/): how easy and fast it is to write code for data and state.

- 🔗 **Related models** — declaring dependencies between domain models (User, Counter)
- 🔄 **Sharing between components** — a single source of truth via `provider()` and composition
- ⏳ **Mutation state** — tracking execution state of async actions
- ⚠️ **Errors** — displaying and handling errors when invoking actions


## Requirements

- **Node.js** 18+ (20+ recommended)
- **pnpm**

## Run locally

### 1. Clone the repository

```bash
git clone https://github.com/vue-modeler/demo-counter-for-user
cd demo-counter-for-user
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
