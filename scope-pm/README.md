# Scope PM

A project management tool for the SafetyCulture LC team, built with Vite + React 18 + Zustand.

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Tech Stack

- **Vite 5** — build tool
- **React 18** — UI library
- **React Router v6** — client-side routing (used for page state via Zustand instead of URL routes)
- **Zustand** — lightweight state management

## Features

- Goal & Project tree navigation
- Kanban, List, Timeline (Gantt), Calendar, and Docs views per project
- Task detail panel with status switching
- Transcript agent simulation (5-step animated processing)
- Slack Inbox integration with task conversion
- Google Calendar integration with AI project matching
- Voice Memo transcription simulation
- Team page with workload visualisation
- Activity feed
- Full architecture reference page
- Modals: New Task, New Project, New Goal, Transcript, Invite Member
- Person Picker with search, workload bars, and presence indicators
- Toast notifications

## Project Structure

```
src/
  data/seed.js          — All seed data (goals, projects, tasks, team, etc.)
  store/useStore.js     — Zustand store with all state + actions
  hooks/useToast.js     — Toast notification hook
  utils/helpers.js      — avatarColor, initials, formatDate, uid, tag helpers
  components/
    layout/             — Sidebar, TopBar, DetailPanel
    ui/                 — Avatar, Badge, PersonPicker, ProgressBar, Toast
    modals/             — TaskModal, ProjectModal, GoalModal, TranscriptModal, InviteModal
    views/              — KanbanView, ListView, GanttView, CalendarView, DocsView
  pages/                — All page components
  App.jsx               — Main layout shell
  App.css               — All styles (copied from prototype)
  main.jsx              — Entry point
```
