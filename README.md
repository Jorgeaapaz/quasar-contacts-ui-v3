# Azure Contacts (quasar-contacts-ui-v3)

## What is this project?

**Azure Contacts** is a frontend single-page application (SPA) built with the [Quasar Framework v2](https://quasar.dev/) (Vue 3) that provides a contact management UI for Azure-sourced personnel data.

The application connects to a local REST API (`ContactsAPI`) and allows users to:

- **Search contacts** using flexible filter criteria: Contact ID, Plant, Location, Function, Contact Name, Phone, and Email. A `%` wildcard can be used in any field to broaden the search.
- **Browse results** in a server-side paginated, sortable data grid with configurable rows per page (2, 5, 10, 20, 30, 40, 50).
- **Export to Excel** — download the current filtered result set as an `.xlsx` file.

### Architecture Overview

| Layer               | Technology                                       |
| ------------------- | ------------------------------------------------ |
| UI Framework        | Quasar v2.16 (webpack via `@quasar/app-webpack`) |
| Component Framework | Vue 3.4                                          |
| State Management    | Vuex 4 (`module-gtm` store module)               |
| HTTP Client         | Axios 1.2                                        |
| Routing             | Vue Router 4                                     |
| Backend API         | `http://localhost/ContactsAPI/api/Contacts/`     |

### Routes

| Path        | Component         | Description               |
| ----------- | ----------------- | ------------------------- |
| `/`         | `IndexPage.vue`   | Home / landing page       |
| `/contacts` | `GTMContacts.vue` | Main contacts search page |

### API Endpoints consumed

| Method | Endpoint          | Purpose                             |
| ------ | ----------------- | ----------------------------------- |
| `POST` | `/GetContacts`    | Fetch paginated & filtered contacts |
| `POST` | `/ExportContacts` | Download contacts as Excel (blob)   |

## Install the dependencies

```bash
yarn
# or
npm install
```

### Start the app in development mode (hot-code reloading, error reporting, etc.)

```bash
quasar dev
```

### Lint the files

```bash
yarn lint
# or
npm run lint
```

### Format the files

```bash
yarn format
# or
npm run format
```

### Build the app for production

```bash
quasar build
```

### Customize the configuration

See [Configuring quasar.config.js](https://v2.quasar.dev/quasar-cli-webpack/quasar-config-js).

## Session Retrospectives

| Date       | File                                                       |
| ---------- | ---------------------------------------------------------- |
| 2026-05-20 | [RETROSPECTIVA-2026-05-20.md](RETROSPECTIVA-2026-05-20.md) |
