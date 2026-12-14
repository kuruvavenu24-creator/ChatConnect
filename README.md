# ChatConnect &mdash; Real-Time Chat Application (Frontend Implementation)

**ChatConnect** is an interactive, responsive, commercial-grade frontend application built with **React 19, Vite 6, React Router 7, Context API, Lucide React icons, and Modular CSS3**, styled using the **Midnight Frost (Dark Navy & Cyan Glassmorphism)** design system.

> **Important Scope Notice (Frontend Simulation Only):**
> This implementation covers the **complete frontend application** using React state, `localStorage`, and `sessionStorage` to simulate realistic messaging, authentication, contacts, groups, search, and preferences. **Backend services (Node.js / Express), databases (MongoDB / MySQL), server-issued JWT security, and Socket.io / WebSocket multi-device sync are NOT implemented in this phase.**

---

## Visual Design System &mdash; Midnight Frost

| Role | Hex Token | CSS Variable |
|---|---|---|
| Primary Background | `#0F172A` | `--navy` |
| Primary Accent | `#06B6D4` | `--cyan` |
| Secondary Surface | `#1E293B` | `--slate` |
| Deep Teal | `#164E63` | `--teal` |
| Primary Text | `#E2E8F0` | `--white` |
| Secondary Text | `#94A3B8` | `--grey` |
| Success | `#16A34A` | `--success` |
| Warning | `#F59E0B` | `--warning` |
| Error / Danger | `#DC2626` | `--danger` |

---

## Quick Start & Local Development

### Prerequisites
- Node.js 18+ and npm 9+

### Commands
```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev

# Build optimized production bundle
npm run build

# Preview production bundle locally
npm run preview
```

---

## Demo Credentials & Accounts

You can click **Try Instant Demo** on the landing page, select a one-click demo persona on `/login`, register a local account, or sign in with the seeded profiles below:

| Name | Email | Username | Demo Password |
|---|---|---|---|
| **Alex Morgan** | `alex.morgan@example.com` | `alexmorgan` | `Demo@1234` |
| **Jordan Taylor** | `jordan.taylor@example.com` | `jordantaylor` | `Demo@1234` |

When creating a new account in `/register`, the simulated verification page accepts demo code **`482910`** (or any 4&ndash;8 character code).

---

## Key Frontend Features

- **Public SaaS Landing Page (`/`)**: Hero overview, interactive preview switcher (Direct Chat vs. Group Channel), capability cards, architecture directory, and mobile menu toggle.
- **Authentication Interfaces (`/login`, `/register`, `/verify-email`, `/forgot-password`, `/reset-password`, `/logout`)**: Field validation, password visibility toggle, live 4-bar strength indicator, `localStorage` vs. `sessionStorage` persistence via **Remember Me**, and simulated email verification / password recovery flows.
- **Authenticated Workspace Shell & Dashboard (`/dashboard`)**: Live metrics calculated dynamically from Context state, quick availability status selector, online contacts cards, recent conversation links, and recent activity timeline.
- **Interactive Chat Workspace (`/chat`, `/chat/:conversationId`)**:
  - Conversation sidebar with thread search and **All / Unread / Groups** filters
  - Send messages with **Enter to Send** / **Shift+Enter**, attachment preview badges, and emoji picker
  - Simulated typing indicator and auto-replies when messaging online contacts
  - **Reply**, **Edit**, **Delete**, **Copy**, **Forward** (modal destination picker), **Emoji Reactions**, and **Star** actions per message
  - In-conversation message search with `<mark>` match highlights and deep-link scrolling (`?highlight=...`)
  - Simulated Voice / Video call preview modals and draft persistence per thread in `sessionStorage`
- **Contacts Directory (`/contacts`)**: Alphabetical A&ndash;Z grouping, All / Online / Offline / Favorites filters, contact preview modal, Add/Edit/Delete contact CRUD modals, and one-click Start Chat.
- **Group Channels & Group Chat (`/groups`, `/group-chat/:groupId`)**: Create and edit groups with avatar preview upload, add/remove participants, member roster panel with online status, and leave group confirmation.
- **Notifications, Global Search, Archives & Starred (`/notifications`, `/search`, `/archived`, `/starred`)**:
  - Categorized notifications with read/unread toggles, delete, and interactive Accept/Decline contact invitation
  - Unified search across contacts, conversations, groups, and message content with `<mark>` keyword highlighting
  - Restore or permanently delete archived chats; view and jump directly to bookmarked starred messages
- **Profile, Settings & Help Center (`/profile`, `/settings`, `/help`)**:
  - Editable display profile with local image avatar preview
  - Multi-section preferences panel (Account, Profile, Appearance density/glow/reduced-motion, Notifications, Privacy, Chat, Accessibility high-contrast/focus ring, Keyboard Shortcuts, Data & Storage JSON export + reset)
  - Searchable FAQ accordion and simulated support/feedback submission forms
- **Resilient UX & Error Views (`/403`, `/404`, `/500`, `/offline`)**: React `ErrorBoundary`, accessible focus-managed modals, toast confirmations, offline status notice banner, and keyboard shortcuts overlay (`?`).

---

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl + K` / `Cmd + K` | Focus global header search or open Global Search |
| `/` | Toggle in-conversation search inside the chat header |
| `Enter` | Send message (when **Press Enter to Send** is enabled) |
| `Shift + Enter` | Insert newline in message composer |
| `Esc` | Close active modal, dropdown, emoji picker, mobile drawer, or cancel reply |
| `?` | Toggle Keyboard Shortcuts helper dialog |

---

## Frontend Architecture

```text
src/
├── assets/          # Brand SVG logo, default user avatar, and default group avatar
├── components/
│   ├── auth/        # Shared PasswordField with visibility & strength indicator
│   ├── chat/        # ConversationSidebar, ChatHeader, MessageList, MessageBubble, Composer, Modals
│   ├── common/      # Button, Input, Avatar, Badge, StatusBadge, Modal, ConfirmDialog, Dropdown, Tooltip, SearchBar, EmptyState, LoadingSkeleton, ToastContainer, ErrorBoundary, RouteTitleManager
│   ├── contacts/    # ContactFormModal & ContactPreviewModal
│   ├── groups/      # GroupFormModal
│   └── layout/      # Header, Sidebar, Footer
├── context/         # AuthContext, SettingsContext, ContactsContext, NotificationsContext, ChatContext, ToastContext
├── data/            # Seeded realistic mock data (DEMO_USERS, INITIAL_CONTACTS, INITIAL_CONVERSATIONS, INITIAL_MESSAGES, INITIAL_NOTIFICATIONS, DEFAULT_SETTINGS, INITIAL_FAQ)
├── hooks/           # useLocalStorage, useDebounce, useMediaQuery, useKeyboardShortcuts
├── layouts/         # PublicLayout, AuthLayout, AppLayout
├── pages/           # public/, auth/, dashboard/, chat/, contacts/, groups/, notifications/, search/, profile/, settings/, support/
├── routes/          # AppRouter & ProtectedRoute guard
├── services/        # storageService.js abstracting LocalStorage & SessionStorage persistence
├── styles/          # Modular CSS3: tokens.css, base.css, layout.css, components.css, pages.css, responsive.css, utilities.css
└── utils/           # storage.js, formatTime.js, validators.js, idGenerator.js
```

> **Legacy Reference Files Preserved:** Root `landing.html`, `pages/*.html`, `components/*.html`, and `css/*.css` from earlier static HTML/CSS phases are retained untouched alongside `src/`.

---

## Browser Storage Simulation Model

All stateful collections persist safely using `chatconnect_v1_*` keys:
- **`localStorage`**: `registered_users`, `session` (when Remember Me is enabled), `contacts`, `conversations`, `messages`, `notifications`, and `settings`
- **`sessionStorage`**: `session` (when Remember Me is disabled) and temporary per-thread composer drafts (`draft_chat-*`)

You can inspect storage usage, export a full JSON snapshot, or reset everything back to seeded demo data anytime under **Settings &rarr; Data & Storage**.
