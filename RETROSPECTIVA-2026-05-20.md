# Retrospectiva de Sesión — 2026-05-20

### Azure Contacts UI — Project Analysis & Documentation

## Resumen / Overview

Session focused on analyzing the `quasar-contacts-ui-v3` project structure, understanding its purpose, and producing complete documentation for the README. No functional code was changed — the work was purely exploratory and documentary.

## Estructura del proyecto / Project Structure

```
src/
├── boot/
│   └── axios.js                   # Axios boot file (global $axios / $api)
├── components/
│   └── GTM/
│       └── GTMContactsComponent.vue   # Core search form + data grid + export
├── layouts/
│   └── MainLayout.vue             # App shell (header, left drawer, router-view)
├── pages/
│   ├── IndexPage.vue              # Home page
│   └── GTM/
│       └── GTMContacts.vue        # /contacts route — wraps GTMContactsComponent
├── router/
│   ├── index.js
│   └── routes.js                  # Two routes: / and /contacts
└── store/
    └── module-gtm/
        ├── state.js               # GTMContacts[], GTMContactsCount
        ├── getters.js             # GTMContacts, GTMContactsCount
        ├── mutations.js           # setGTMContacts, setGTMContactsCount
        └── actions.js             # getContacts (POST), exportContacts (blob POST)
```

## Componentes clave / Key Components

### `GTMContactsComponent.vue`

The main UI component. Responsibilities:

- Renders a search form with 7 filter fields (Id, Plant, Location, Function, Contact, Phone, Email)
- Handles `@submit` → dispatches `gtm/getContacts` with pagination + criteria payload
- Handles `@request` (table pagination event) → re-fetches with updated page/sort
- Renders a `q-table` with server-side pagination, sticky dark headers, orange row highlight
- Export button dispatches `gtm/exportContacts` and triggers browser file download

### `module-gtm` Vuex Store

| Action                  | HTTP call                     | What it does                                |
| ----------------------- | ----------------------------- | ------------------------------------------- |
| `getContacts(model)`    | `POST /GetContacts`           | Commits contacts array + total count        |
| `exportContacts(model)` | `POST /ExportContacts` (blob) | Creates object URL and auto-clicks download |

## Comandos para levantar la aplicación / Running the App

```bash
# Install dependencies (first time)
yarn

# Start development server (hot reload)
quasar dev

# Build for production
quasar build
```

The app runs on `http://localhost:9000` by default (Quasar webpack default).

## Requisitos / Prerequisites

- Node.js `^16 || ^18 || ^20`
- yarn `>= 1.21.1` or npm `>= 6.13.4`
- Backend API running at `http://localhost/ContactsAPI/` (IIS or similar)

## Problemas conocidos / Known Issues

| Problem                                                                     | Notes                                                                                                                                                                |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `axios.js` boot file has a placeholder `baseURL: 'https://api.example.com'` | Store actions use direct `axios` import with hardcoded `http://localhost/ContactsAPI/...` URLs instead of the boot-configured `api` instance. Should be aligned.     |
| API URLs are hardcoded                                                      | `http://localhost/ContactsAPI/...` is set directly in `store/module-gtm/actions.js`. Consider moving to `.env` variables (`VITE_API_BASE_URL` or Quasar env config). |
| No error handling displayed to the user                                     | `catch (error) {}` blocks in store actions silently swallow errors. A notification (e.g., `$q.notify`) should be added.                                              |

## Resultados y conclusiones / Results & Conclusions

- Project is functional and well-structured for its scope.
- The component/store/page separation follows Quasar conventions correctly.
- Main areas to improve before production: environment-based API URLs, unified axios instance, and user-visible error handling.
