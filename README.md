# Goodstuff — UI Playground

A small, opinionated UI playground built with React, TypeScript, Tailwind CSS v4 and shadcn/ui conventions.

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build |

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- shadcn/ui-style components powered by Radix UI
- Lucide icons

## Features

- Collapsible desktop sidebar and mobile navigation
- Landing page and interactive component gallery
- Dark mode by default, with a persistent light-mode option
- Accessible primitives and reusable UI components

The repository includes `components.json` and the `@/*` import alias for adding more components with the shadcn CLI:

```bash
npx shadcn@latest add button
```
