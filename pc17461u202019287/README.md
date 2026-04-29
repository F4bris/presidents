# PC1 - US Presidents Explorer

## Description
A Vue 3 web application that displays information about US Presidents, built for the White House Historical Association. The app fetches president data from a public API and presents it in a card-based interface with multi-language support.

## Features
- Displays US Presidents in responsive cards (name, ordinal, years in office, vice presidents, photo)
- "See Biography" button that redirects to the official White House Historical Association biography page
- Language switcher between English (EN) and Spanish (ES) using Vue i18n
- Institution logo fetched via Clearbit Logo API
- Responsive design using PrimeFlex grid system
- Material theme via PrimeVue

## Tech Stack / Dependencies
| Package | Purpose |
|---|---|
| Vue 3 | Frontend framework (Composition API) |
| Vite | Build tool |
| PrimeVue 4 | UI component library (Material theme) |
| PrimeFlex | CSS utility grid system |
| Axios | HTTP client for API calls |
| Vue i18n | Internationalization (EN / ES) |

## Project Structure
```
src/
├── shared/              # General UI components (toolbar, footer, layout)
│   ├── infrastructure/  # Logo API adapter
│   └── presentation/
│       └── components/
├── exploration/         # Presidents subdomain
│   ├── domain/model/    # President entity
│   ├── infrastructure/  # API adapter + Assembler
│   ├── application/     # Presidents store
│   └── presentation/    # Pages and components
├── locales/             # i18n translation files (en.json, es.json)
├── i18n.js
├── main.js
└── app.vue
```

## Author
- Code: u202019287
- Name: Gabriel [Apellido]
- Course: 1ASI0730 - Aplicaciones Web
- NRC: 7461
