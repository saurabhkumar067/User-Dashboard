# User Dashboard

React + Tailwind CSS implementation of the Frontend Engineer task.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | React 18 |
| Styling | Tailwind CSS 3 |
| Chart | Recharts (Pie chart) |
| State | `useState` / custom hook — mirrors RxJS `BehaviorSubject` |
| Lazy loading | `React.lazy` + `Suspense` |
| Build | Vite |

## Project structure

```
src/
├── constants.js                  # Brand colours, roles, seed data
├── hooks/
│   └── useUserService.js         # BehaviorSubject-style user state
├── components/
│   ├── UserDashboardComponent.jsx  # Top-level orchestrator
│   ├── Modal.jsx                   # Lazy-loads UserFormComponent
│   ├── UserFormComponent.jsx       # Validated add-user form
│   ├── RoleChart.jsx               # Live recharts pie chart
│   ├── UserTable.jsx               # Paginated, searchable table
│   └── StatCard.jsx                # Summary stat widget
├── App.jsx
├── main.jsx
└── index.css                     # Tailwind directives + animations
```

## Quick start

```bash
npm install
npm run dev
```

Open **http://localhost:5173**

## Features

- **User table** — Name / Email / Role columns, updates in real time
- **Pie chart** — live role distribution (Admin / Editor / Viewer)
- **Add User modal** — lazy-loaded, form-validated popup
- **Search** — filters across name, email, and role
- **Role filter** — dropdown to narrow by role
- **Sort** — click the Name column header to toggle asc/desc
- **Pagination** — 5 rows per page with prev/next controls
- **Flash animation** — newly added rows glow blue briefly
- **48 px buttons & inputs** — per spec

## Colour theme

| Token | Hex |
|---|---|
| Dark background | `#383838` |
| Navy primary | `#1c4980` |
