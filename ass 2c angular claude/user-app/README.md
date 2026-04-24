# UserApp — Angular 17

A full Angular application with **Register**, **Login**, and **Profile** features, migrated and enhanced from a plain HTML/CSS/JS codebase.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
ng serve

# 3. Open in browser
# http://localhost:4200
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── navbar/         ← Top navigation bar
│   │   ├── register/       ← Registration form
│   │   ├── login/          ← Login form
│   │   └── profile/        ← User profile + all-users table
│   ├── guards/
│   │   └── auth.guard.ts   ← AuthGuard (protected routes) + GuestGuard
│   ├── models/
│   │   └── user.model.ts   ← User & LoginCredentials interfaces
│   ├── services/
│   │   └── auth.service.ts ← Register / Login / Logout via localStorage
│   ├── app.module.ts
│   └── app.component.ts
├── styles.scss             ← Global design tokens + shared utilities
└── index.html
```

---

## ✨ Features

| Feature | Details |
|---|---|
| **Register** | Reactive form with full validation (required, minLength, email, pattern, custom password match, future-date check) |
| **Login** | Email + password auth against localStorage, BehaviorSubject session |
| **Profile** | Two tabs — *My Profile* (contact / personal / address cards) and *All Users* (sortable table with "You" highlight) |
| **Guards** | `AuthGuard` blocks `/profile` when logged out; `GuestGuard` redirects logged-in users away from `/register` and `/login` |
| **Navbar** | Sticky, blur-backdrop, shows avatar + name when logged in |
| **Toast notifications** | Success/error feedback on every action |

---

## 🎨 Design

- **Dark theme** — deep `#0b0d11` background with subtle grid texture
- **Amber/gold accent** (`#e8b86d`) — glows, borders, badges
- **Fonts** — Syne (display/headings) + DM Sans (body)
- **Animations** — `fadeUp` entrance, spinner on async actions, hover lifts on buttons

---

## 🔧 Tech Stack

- Angular 17 (NgModule, Reactive Forms, Router)
- SCSS with CSS custom properties
- localStorage for persistence (no backend required)
- RxJS `BehaviorSubject` for reactive auth state

---

## 🛣 Routes

| Path | Component | Guard |
|---|---|---|
| `/register` | RegisterComponent | GuestGuard |
| `/login` | LoginComponent | GuestGuard |
| `/profile` | ProfileComponent | AuthGuard |
| `/**` | → `/register` | — |
