# Admin Web Design Specification

## Goal

Create an independent desktop-first management frontend at `E:\Project\social\admin-web` that visually follows the supplied admin screenshots as closely as practical. The existing `miniapp` project remains unchanged.

## Scope

Routes:

- `/login`
- `/dashboard`
- `/community-services`
- `/education-services`
- `/dramas`
- `/orders`
- `/users`
- `/home-config`
- `/accounts`

The first release is a frontend prototype backed by local mock data. It must be usable without a backend and demonstrate the primary management interactions.

## Technology

- Vue 3 + Vite + JavaScript
- Vue Router for route navigation
- Pinia for authentication, navigation, and shared mock state
- Element Plus only where it accelerates behavior such as dialogs, forms, pagination, and switches
- Custom SCSS/CSS for layout, density, color, card, table, and shell styling
- Element Plus Icons plus lightweight CSS/SVG icons where the screenshot needs a closer visual match

## Visual Language

- Desktop-first admin canvas with a pale gray application background
- White cards with subtle borders and restrained shadows
- Compact typography and dense tables matching the screenshots
- Persistent light sidebar, top toolbar, breadcrumbs, tab-like page labels, and user controls
- Green as the primary action/status color; blue, orange, red, and purple for metric and business-state accents
- Login page uses a very light green/gray gradient field and a centered white login card
- Avoid default Element Plus spacing and colors when they visibly diverge from the samples

## Shared Shell

- Login is outside the authenticated shell
- Authenticated pages share sidebar, top toolbar, breadcrumb/page-tab area, content background, and responsive collapse behavior
- Sidebar exposes all eight management sections and highlights the active route
- Header provides search, theme/display controls, fullscreen affordance, notification affordance, and user menu affordance
- Route access is frontend-only: unauthenticated access redirects to `/login`; login stores a local mock session

## Page Requirements

### Login

- Brand mark and product name at the upper-left of the login canvas
- Centered white card with welcome title, role selector, username, password, remember option, and green login button
- Include a small footer/version treatment

### Dashboard

- Four metric cards for users, orders, service/content metrics, and revenue/amount
- Trend/chart placeholder area and service-category distribution panel
- Recent orders table with status tags and compact rows

### Community Services

- Filter/search toolbar and green create button
- Dense service table: name, category, price, monthly volume, rating, online status, actions
- Category/status tags, edit, delete, and online/offline actions
- Detail/edit dialog uses the service fields represented in the mini-program mock data

### Education Services

- Summary metric cards followed by a dense education-service table
- Service category, price, enrollment/volume, rating, status, and actions
- Create/edit dialog and status toggling

### AI Dramas

- Category filters and create button
- Multi-column drama cards with gradient cover, episode badge, category, plays, likes, status, and actions
- Edit/delete/status interactions

### Orders

- Status tabs, filter controls, and dense order table
- Order number, user, service/content, amount, status, time, and actions
- Detail dialog and status transition controls

### Users

- Search/filter toolbar and user table
- Avatar, display name, masked phone, registration date, order count, spend, status, and action column
- User detail/edit dialog and status toggle

### Home Configuration

- Hero/banner preview and editable banner list
- Quick-entry configuration and recommendation/content configuration
- Preserve the mini-program's green, blue, yellow, and pink content palette
- Provide edit, enable/disable, and ordering affordances in the prototype

### Accounts

- Admin account table with username, role, permission tags, status, creation date, and actions
- Create/edit admin dialog and status switch

## State and Interaction

- All pages read from shared Pinia mock stores so edits are visible after navigation
- State persists to local storage where useful for login, toggles, and CRUD prototype changes
- Search/filter/pagination operate on local arrays
- Destructive actions require confirmation
- Forms validate required fields and display inline errors
- Empty states and loading states exist for list pages
- No real API, authentication provider, upload service, chart backend, or payment integration is included

## Responsive Behavior

- Optimize for the wide desktop screenshots first
- At narrower widths, sidebar can collapse and tables may scroll horizontally
- Preserve usable minimum content width rather than forcing a mobile layout that diverges from the samples

## Verification

- `npm run build` must pass in `admin-web`
- Run the dev server and inspect each route in a browser at desktop width
- Capture screenshots for login, dashboard, community services, education, dramas, orders, users, home configuration, and accounts
- Check that shell navigation, dialogs, filters, status changes, and route guards work without console errors

## Explicit Non-Goals

- Backend API implementation
- Real role/permission enforcement
- Production authentication/security
- Pixel-identical chart rendering where the screenshots only imply a chart
- Mobile-first redesign
