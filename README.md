# Daymark

**A calmer way to keep track of what matters today.**

Daymark is a responsive, local-first task manager built with React, Tailwind CSS, and Vite. Add tasks with optional notes and priority, edit or delete them, mark them complete, filter the list, and clear completed items. Your tasks persist in the current browser with `localStorage`; there is no account or backend.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Data and privacy

Tasks stay in this browser's local storage under the `daymark.tasks.v1` key. Clearing browser storage removes the saved list. No task data is sent to a server.
