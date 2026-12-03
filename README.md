# ChatConnect &ndash; Real-Time Chat Application

## Development Phase 1: Complete HTML5 Structure Only

**ChatConnect** is a modern, scalable real-time messaging platform designed for direct conversations, organized group communication, and secure workspace collaboration.

This repository currently contains **Phase 1**, which establishes the complete, accessible, semantic **HTML5-only** multi-page foundation. No CSS, JavaScript, React, or backend implementation is included in this phase.

---

## Planned Technology Stack (Future Phases)

- **Frontend:** React.js
- **Backend:** Node.js &amp; Express.js
- **Real-Time Communication:** Socket.io
- **Database:** MongoDB
- **Authentication:** JSON Web Tokens (JWT)
- **Planned Capabilities:** File sharing, real-time notifications, group conversations, presence tracking, and full message management

---

## Project Architecture (Phase 1)

```text
ChatConnect/
│
├── index.html
│
├── pages/
│   ├── login.html
│   ├── register.html
│   ├── forgot-password.html
│   ├── reset-password.html
│   ├── dashboard.html
│   ├── chat.html
│   ├── contacts.html
│   ├── groups.html
│   ├── group-chat.html
│   ├── profile.html
│   ├── settings.html
│   ├── notifications.html
│   ├── search.html
│   ├── archived-chats.html
│   ├── starred-messages.html
│   ├── help.html
│   └── 404.html
│
├── components/
│   ├── header.html
│   ├── sidebar.html
│   ├── chat-header.html
│   ├── message-item.html
│   ├── conversation-item.html
│   └── notification-item.html
│
└── README.md
```

---

## Pages Overview

### Landing Page
- `index.html` &mdash; Public welcome page presenting ChatConnect branding, primary navigation, hero overview, platform capabilities, real-time messaging introduction, group communication overview, security/privacy highlights, feature directory, and login/registration CTAs.

### Authentication Flow (`pages/`)
- `pages/login.html` &mdash; Sign-in form with email/username, password, remember-me checkbox, forgot-password link, and registration link.
- `pages/register.html` &mdash; Account creation form with full name, username pattern validation, email, password, confirm password, and terms acceptance checkbox.
- `pages/forgot-password.html` &mdash; Recovery instructions and registered email request form.
- `pages/reset-password.html` &mdash; Password reset form with new password and confirmation fields.

### Core Messaging &amp; Workspace (`pages/`)
- `pages/dashboard.html` &mdash; Authenticated workspace home featuring application header, navigation sidebar, welcome banner, profile summary, conversation/message/group summary counts, recent chats, activity feed, and suggested contacts.
- `pages/chat.html` &mdash; Full direct messaging interface containing:
  - **Conversation Sidebar:** Search, new conversation link, All/Unread/Group filters, avatars, message previews, timestamps, unread counts, and online/offline status.
  - **Active Conversation Header:** Contact avatar, name, username, online/offline indicator, last seen placeholder, call button placeholders, in-chat search, and disclosure options.
  - **Message History:** Semantic `<article>` messages supporting text, sent/received states, timestamps, date separators, edited indicator, deleted placeholder, reply-to-message blockquotes, forwarded messages, delivery status, read receipts, system notifications, and unread separator.
  - **Message Composer:** Reply preview panel, `maxlength="2000"` textarea, file input, attachment/emoji placeholders, and send button.
- `pages/contacts.html` &mdash; Contact search, All/Online/Offline sections, availability status, last seen placeholders, start conversation links, and add contact form.
- `pages/groups.html` &mdash; Create group form (name, description, image upload, member selection) and existing groups directory with member counts and admin info.
- `pages/group-chat.html` &mdash; Group messaging workspace with group header, sender-identified messages, replies/forwards, composer, and group information/member roster sidebar.

### Account, Organization &amp; Support (`pages/`)
- `pages/profile.html` &mdash; Profile overview (avatar, name, username, email, bio, join date, online status) and edit profile form with image upload.
- `pages/settings.html` &mdash; Organized into Account Settings, Privacy Settings, Notification Preferences, Security Settings (active sessions and logout from other sessions), and Account Management (logout and deletion request).
- `pages/notifications.html` &mdash; Categorized notifications (All, Unread, Messages, Groups, Contact Requests) with timestamps, mark-as-read placeholders, and preferences link.
- `pages/search.html` &mdash; Global search form and categorized results across Messages, Contacts, and Groups.
- `pages/archived-chats.html` &mdash; Archived conversation list with previews, archive timestamps, restore placeholders, and open chat links.
- `pages/starred-messages.html` &mdash; Bookmarked messages with original sender, conversation context, timestamp, and jump-to-original links.
- `pages/help.html` &mdash; Help center with FAQ disclosures (`<details>`/`<summary>`), account/messaging/privacy support sections, and contact support form.
- `pages/404.html` &mdash; Error page with recovery links to Dashboard and Homepage.

---

## Reusable Component Templates &amp; Future React Conversion

Standalone HTML5 documents do not natively import external HTML partials without JavaScript or a build pipeline. To preserve full independent rendering for every page in Phase 1 while preparing clean boundaries for Phase 2 React migration:

1. **Every page in `pages/` is self-contained** and renders completely on its own when opened directly in any browser.
2. **`components/` provides canonical HTML5 structural references** for future React JSX components:
   - `components/header.html` &rarr; Future `Header` component
   - `components/sidebar.html` &rarr; Future `Sidebar` component
   - `components/chat-header.html` &rarr; Future `ChatHeader` component
   - `components/message-item.html` &rarr; Future `MessageItem` component
   - `components/conversation-item.html` &rarr; Future `ConversationItem` component
   - `components/notification-item.html` &rarr; Future `NotificationItem` component
3. Each component file is also wrapped in a valid HTML5 document preview so it can be inspected independently in a browser, and includes inline documentation mapping `data-*` attributes and classes to future React props.

---

## Structural Hooks for Future Integration

- **Section &amp; Element IDs:** Unique IDs on major page landmarks, forms, inputs, and interactive regions.
- **Consistent Classes:** Shared class names (`.app-header`, `.app-sidebar`, `.conversation-item`, `.message-item`, `.notification-item`, `.contact-card`, `.group-card`) ready for Phase 2 styling and component extraction.
- **Data Attributes:** Semantic hooks including `data-user-id`, `data-current-user-id`, `data-conversation-id`, `data-group-id`, `data-message-id`, `data-sender-id`, `data-notification-id`, `data-status`, `data-unread-count`, and `data-api-endpoint`.
- **HTML5 Validation:** Native `required`, `minlength`, `maxlength`, `pattern`, `type="email"`, `type="search"`, `type="password"`, and `type="file"` constraints throughout all forms.

---

## Phase 1 Compliance Checklist

- Pure HTML5 markup only across all 24 HTML pages and component templates.
- Zero CSS files, `<style>` blocks, or inline `style` attributes.
- Zero JavaScript files, `<script>` tags, or inline event handlers (`on*`).
- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<section>`, `<article>`, `<footer>`) and accessible `<label>` associations on every form control.
- Valid relative navigation links across `index.html`, `pages/*`, and `components/*`.
