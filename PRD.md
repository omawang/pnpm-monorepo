# PRD — Simple Monorepo Learning Project

## 1. Project Overview

This project is a simple fullstack monorepo created for learning purposes.

The goal is to understand how a monorepo works by building:

- a frontend application using React + Vite + TailwindCSS
- a backend API using Express + TypeScript
- a shared internal package for reusable types

The backend does not use a database.
Data will be served from a local JSON file to keep the project lightweight and focused on monorepo concepts.

---

# 2. Goals

The main objective is to learn:

- monorepo structure
- workspace management
- internal package sharing
- shared TypeScript types
- running multiple apps in a single repository
- frontend-backend communication

---

# 3. Tech Stack

## Monorepo

- pnpm workspace

## Frontend

- React
- Vite
- TypeScript
- TailwindCSS

## Backend

- Node.js
- Express
- TypeScript

---

# 4. Repository Structure

```txt
simple-monorepo/
│
├── apps/
│   ├── web/              # React Vite frontend
│   └── api/              # Express API
│
├── packages/
│   └── shared/           # Shared types
│
├── package.json
├── pnpm-workspace.yaml
└── tsconfig.base.json
```

---

# 5. Product Scope

The application is intentionally minimal.

The frontend only needs to:

- fetch data from API
- display the data on screen

The backend only needs to:

- provide REST API endpoint
- read data from local JSON file

---

# 6. Functional Requirements

## 6.1 Frontend Application (`apps/web`)

### Description

A simple React Vite application that displays todo data fetched from the API.

### Features

- Fetch todo list from backend API
- Display todo items
- Use shared TypeScript types from internal package
- Basic responsive UI using TailwindCSS

### UI Example

```txt
Todo List

- Learn Monorepo
- Setup React Vite
- Setup Express API
```

### API Integration

Frontend fetches data from:

```txt
GET http://localhost:4000/todos
```

### Expected Behavior

- Show loading state while fetching
- Render todo list after successful fetch
- Handle simple fetch error state

---

## 6.2 Backend API (`apps/api`)

### Description

A simple Express API written in TypeScript.

### Features

- Express server
- REST endpoint
- Read data from local JSON file
- Return JSON response
- Use shared TypeScript types

### API Endpoint

#### GET `/todos`

Response:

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

### Data Source

Data stored in local file:

```txt
apps/api/src/data/todos.json
```

Example:

```json
[
  {
    "id": "1",
    "title": "Learn Monorepo",
    "done": false
  }
]
```

### Non-Goals

The API does NOT require:

- database
- authentication
- ORM
- validation library
- complex architecture

---

## 6.3 Shared Package (`packages/shared`)

### Description

Shared internal package used by both frontend and backend.

### Features

Provide reusable TypeScript types.

### Example

```ts
export type Todo = {
  id: string;
  title: string;
  done: boolean;
};
```

### Purpose

To demonstrate:

```txt
single source of truth
```

for shared application types.

---

# 7. Non-Functional Requirements

## Simplicity

The project should remain:

- beginner-friendly
- easy to understand
- minimal configuration
- focused on monorepo fundamentals

## Fast Local Development

All applications should be runnable from the monorepo root.

---

# 8. Development Workflow

## Install Dependencies

```bash
pnpm install
```

## Run All Applications

```bash
pnpm dev
```

## Run Frontend Only

```bash
pnpm --filter web dev
```

## Run Backend Only

```bash
pnpm --filter api dev
```

---

# 9. Learning Objectives

After completing this project, the developer should understand:

## Workspace Management

How multiple applications live in a single repository.

## Internal Package Sharing

How apps consume shared local packages.

## Shared Type Safety

How frontend and backend use the same TypeScript types.

## Dependency Management

How monorepo dependencies are managed centrally.

## Cross-App Development

How frontend and backend communicate within monorepo architecture.

---

# 11. Success Criteria

The project is considered successful if:

- frontend successfully fetches data from API
- data is displayed correctly in UI
- frontend and backend share the same TypeScript type
- all apps run from a single monorepo workspace
- developer understands the basic monorepo workflow
