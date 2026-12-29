# 🌊 Coralwood Hotel

[![CI](https://github.com/neerajSharma94/coralwood-hotel/actions/workflows/ci.yml/badge.svg)](https://github.com/neerajSharma94/coralwood-hotel/actions/workflows/ci.yml)
[![Deploy](https://github.com/neerajSharma94/coralwood-hotel/actions/workflows/deploy.yml/badge.svg)](https://github.com/neerajSharma94/coralwood-hotel/actions/workflows/deploy.yml)

A fast, accessible website for **Coralwood Hotel**, a fictional boutique seaside hotel. Visitors can browse rooms, filter and sort them, shortlist and compare favourites, and request a stay with a live price estimate.

🔗 **Live demo:** https://neerajsharma94.github.io/coralwood-hotel/

![Coralwood Hotel home page](docs/screenshots/home.jpg)

## ✨ Features

- 🔎 **Room search with shareable URLs.** Filter by type, max price, guests, minimum size, breakfast and pets, then sort by price, rating or size. Every filter is stored in the query string, so a search can be bookmarked or shared.
- 🖼️ **Room detail pages** with a keyboard-friendly photo gallery, room facts, amenities and similar-room suggestions.
- 🧾 **Booking request form** with client-side validation and a **live price estimate**: weekend surcharge, long-stay discount and taxes. Submitting shows a confirmation summary. It's a demo, so nothing is sent anywhere.
- ❤️ **Saved rooms.** Shortlist rooms with the heart button. They're stored in `localStorage` and synced across tabs, and two or more saved rooms can be **compared side by side**.
- 🌗 **Dark mode** that follows the system setting until you pick one, with no flash of the wrong theme on load.
- ⚡ **Performance:** route-level code splitting with `React.lazy`, responsive `srcset` images, lazy-loaded photos below the fold, and preconnects for the image and font hosts.
- ♿ **Accessibility:** semantic landmarks, a skip link, labelled controls, visible focus styles, `aria-live` result counts, reduced-motion support, and fully keyboard-operable filters, gallery and forms.
- 🔍 **SEO:** a page title and meta description on every route, using React 19's built-in `<title>`/`<meta>` hoisting.

## 📸 Screenshots

| Rooms & filters                              | Room detail & booking                                      |
| -------------------------------------------- | ---------------------------------------------------------- |
| ![Rooms page](docs/screenshots/rooms.jpg)    | ![Room detail page](docs/screenshots/room-detail.jpg)      |
| **Dark mode**                                | **Saved rooms comparison**                                 |
| ![Dark mode](docs/screenshots/dark-mode.jpg) | ![Compare saved rooms](docs/screenshots/saved-compare.jpg) |

<p align="center"><img src="docs/screenshots/mobile.jpg" alt="Mobile view of a room page" width="300" /></p>

## 🧰 Tech stack

| Area    | Tools                                                                                         |
| ------- | --------------------------------------------------------------------------------------------- |
| UI      | React 19, TypeScript (strict), CSS Modules with design tokens                                 |
| Routing | React Router (lazy-loaded routes, URL search params as state)                                 |
| Build   | Vite                                                                                          |
| Testing | Vitest, React Testing Library, user-event, jsdom                                              |
| Quality | ESLint (typescript-eslint, react-hooks), Prettier, EditorConfig                               |
| CI/CD   | GitHub Actions: lint, typecheck, test and build on every PR; deploy to GitHub Pages on `main` |

## 🚀 Getting started

Requires Node.js 22.22 or newer (see `.nvmrc`).

```bash
git clone https://github.com/neerajSharma94/coralwood-hotel.git
cd coralwood-hotel
npm install
npm run dev
```

Open http://localhost:5173.

### Scripts

| Command              | What it does                                    |
| -------------------- | ----------------------------------------------- |
| `npm run dev`        | Start the dev server with hot reload            |
| `npm run build`      | Typecheck and build for production into `dist/` |
| `npm run preview`    | Serve the production build locally              |
| `npm test`           | Run the test suite once                         |
| `npm run test:watch` | Run tests in watch mode                         |
| `npm run lint`       | Lint with ESLint                                |
| `npm run typecheck`  | Type-check without emitting                     |
| `npm run format`     | Format everything with Prettier                 |

## 🗂️ Project structure

```
src/
├── components/   # Reusable UI: RoomCard, RoomFilters, Gallery, BookingForm, Header…
├── context/      # Theme and saved-rooms providers (+ their hooks)
├── data/         # Room catalogue, amenities and image helpers
├── hooks/        # useLocalStorage and page-title helpers
├── lib/          # Pure, tested logic: filters, pricing, booking validation, formatting
├── pages/        # Route components (each lazy-loaded)
├── styles/       # Global styles and light/dark design tokens
├── test/         # Test setup and render helpers
├── types/        # Domain types
├── App.tsx       # Route table
└── main.tsx      # Entry point and providers
```

Business rules (filtering, sorting, price quotes, validation) live in `src/lib` as pure functions with their own unit tests. Components stay thin and are covered by behaviour-focused tests.

## 🧪 Testing

```bash
npm test
```

The suite covers URL parsing and serialisation of filters, filtering and sorting, price quotes (weekend surcharge, long-stay discount, taxes), booking validation, favourites persistence, the comparison table, routing (including 404s), the hero search and the theme toggle.

## 📝 Notes

- Coralwood Hotel, its rooms, prices and reviews are fictional.
- Photos are hotlinked from [Unsplash](https://unsplash.com) under the [Unsplash License](https://unsplash.com/license). Thanks to the photographers.

## 📄 License

[MIT](LICENSE)
