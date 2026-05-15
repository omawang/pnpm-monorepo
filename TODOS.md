# TODOs

Implementation checklist derived from [PRD.md](D:\Code\dev\pnpm-monorepo\PRD.md), now with terminal commands for each stage.

## 1. Monorepo Setup

- [x] Initialize the root workspace files.
- [x] Create the monorepo folder structure.
- [x] Prepare root scripts and shared TypeScript config.

Run:

```bash
mkdir apps
mkdir packages
mkdir apps\web
mkdir apps\api
mkdir packages\shared
pnpm init
```

Then create these files manually:

- [x] `pnpm-workspace.yaml`
- [x] `tsconfig.base.json`
- [x] Update root `package.json` with workspace scripts like `dev`

Suggested `pnpm-workspace.yaml`:

```yaml
packages:
  - apps/*
  - packages/*
```

- [x] Ensure the repo can be installed from the root with:

```bash
pnpm install
```

## 2. Shared Package (`packages/shared`)

- [x] Initialize the shared package.
- [x] Add TypeScript as a package dependency or workspace dependency.
- [x] Create and export the shared `Todo` type.

Run:

```bash
cd packages/shared
pnpm init
pnpm add -D typescript
mkdir src
```

Create `src/index.ts` with:

```ts
export type Todo = {
  id: string;
  title: string;
  done: boolean;
};
```

- [x] Update `packages/shared/package.json` so the package can be imported by both apps.
- [x] Optionally add a build script if you want compiled output later.

## 3. Backend API (`apps/api`)

- [x] Create the API package.
- [x] Install Express and TypeScript tooling.
- [x] Create the JSON data source.
- [x] Implement `GET /todos`.
- [x] Use the shared `Todo` type.

Run:

```bash
cd D:\Code\dev\pnpm-monorepo\apps\api
pnpm init
pnpm add express cors
pnpm add -D typescript tsx @types/node @types/express
mkdir src
mkdir src\data
```

Create sample data in `apps/api/src/data/todos.json`:

```json
[
  {
    "id": "1",
    "title": "Learn Monorepo",
    "done": false
  },
  {
    "id": "2",
    "title": "Setup React Vite",
    "done": true
  }
]
```

- [x] Create `src/index.ts` for the Express server.
- [x] Add a `dev` script to `apps/api/package.json`.
- [x] Run the API on `http://localhost:4000`.

Suggested dev command:

```bash
pnpm exec tsx src/index.ts
```

- [x] Keep the backend intentionally minimal:
  - no database
  - no authentication
  - no ORM
  - no validation library
  - no unnecessary architecture

## 4. Frontend App (`apps/web`)

- [x] Scaffold the React + Vite + TypeScript app.
- [x] Install and configure TailwindCSS.
- [ ] Use the shared `Todo` type.
- [ ] Fetch and render todos from the API.

Run from the repo root:

```bash
pnpm create vite apps/web --template react-ts
cd apps/web
pnpm install
pnpm add -D tailwindcss @tailwindcss/vite
```

- [ ] Configure Tailwind in the Vite app.
- [ ] Build a simple responsive todo list UI.
- [ ] Show loading state while fetching.
- [ ] Show error state if fetching fails.
- [ ] Render todos after a successful fetch.
- [ ] Optionally show `done` status in the UI.

## 5. Wire Up Workspace Dependencies

- [ ] Add the shared package to both apps.
- [ ] Confirm both apps can import the same `Todo` type.

Run:

```bash
cd D:\Code\dev\pnpm-monorepo
pnpm --filter api add shared@workspace:*
pnpm --filter web add shared@workspace:*
```

- [ ] Update imports in both apps to use the shared package entry point.

## 6. Root Scripts and Local Development

- [ ] Add root scripts for running apps from the monorepo root.
- [ ] Make sure frontend-only and backend-only commands work.

Suggested commands to support in root `package.json`:

```bash
pnpm --filter api dev
pnpm --filter web dev
pnpm dev
```

If you want a single root command to run both apps, install a helper:

```bash
cd D:\Code\dev\pnpm-monorepo
pnpm add -D concurrently
```

Example root `dev` script idea:

```json
{
  "scripts": {
    "dev": "concurrently \"pnpm --filter api dev\" \"pnpm --filter web dev\""
  }
}
```

## 7. Integration Checks

- [ ] Start the backend by itself and verify `GET /todos` responds.

Run:

```bash
cd D:\Code\dev\pnpm-monorepo
pnpm --filter api dev
```

Test in another terminal:

```bash
curl http://localhost:4000/todos
```

- [ ] Start the frontend by itself and confirm it loads.

Run:

```bash
cd D:\Code\dev\pnpm-monorepo
pnpm --filter web dev
```

- [ ] Start both apps together from the root.

Run:

```bash
cd D:\Code\dev\pnpm-monorepo
pnpm dev
```

- [ ] Confirm the frontend successfully fetches and displays todo data from the API.
- [ ] Confirm shared types work on both sides without duplication.

## 8. Final Verification

- [ ] `pnpm install` works from the monorepo root.
- [ ] `pnpm --filter api dev` starts the API successfully.
- [ ] `pnpm --filter web dev` starts the frontend successfully.
- [ ] `pnpm dev` starts both applications successfully.
- [ ] The frontend displays data from `http://localhost:4000/todos`.
- [ ] The API reads data from `apps/api/src/data/todos.json`.
- [ ] The shared `Todo` type is used by both frontend and backend.
- [ ] The repository stays simple and focused on monorepo learning fundamentals.
