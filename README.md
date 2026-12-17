<div align="center">

# VYORA

### Your evolution. Your way.

A premium, responsive landing page introducing VYORA — a fitness and wellness platform concept that brings together training, progress, personal guidance, and purposeful technology.

[Live Website](https://vite-vyora-website-lucas-vinicius-bermudes-projects.vercel.app) · [Repository](https://github.com/LucasViniciusBermudes/VITE-Vyora-Website)

</div>

---

## About

VYORA is built around a simple belief: **every evolution is personal**.

The website presents the vision behind a connected fitness experience, designed for both people working toward their goals and personal trainers supporting their journeys. Its visual direction combines editorial fitness imagery, a dark interface, mint accents, and motion details to create a modern, immersive brand experience.

This repository contains the **institutional website / landing page**. It is not the full VYORA application: product capabilities are presented as concepts and illustrative interactions, not as a connected backend or live user platform.

## Website experience

The landing page is organized as a guided, full-screen visual journey:

- **Hero** — Introduces the VYORA identity and its central message.
- **About** — Explains the brand's purpose and approach to personal evolution.
- **Connected experience** — Lets visitors switch between the student and personal trainer perspectives.
- **Platform** — Presents four areas: training, progress, intelligence, and personal guidance.
- **VYORA AI** — Introduces the concept of AI-assisted organization and support.
- **Philosophy** — Communicates the principles behind the brand.
- **Final call to action** — Closes the experience with a next-step message.

### Interaction and motion

- Responsive navigation with a mobile menu.
- Section-aware navigation and scroll progress indicator.
- Interactive student / personal trainer content switch.
- Selectable platform feature cards with contextual descriptions.
- Interactive VYORA AI focus topics.
- Scroll-triggered reveal effects, scene depth, and pointer-responsive details.
- Respects the user's reduced-motion preference.
- Refresh behavior starts the page at the top instead of restoring the previous scroll position; URL hash fragments are cleared on reload.

## Tech stack

| Technology | Role |
| --- | --- |
| React 19 | Component-based user interface |
| TypeScript | Typed application code |
| Vite | Development server and production build |
| CSS | Layout, responsive styling, visual effects, and animations |
| Tailwind CSS 4 | Styling toolchain integration |
| Lucide React | Interface iconography |

## Visual identity

The visual system uses:

- **Dark charcoal** for backgrounds and surfaces.
- **Mint / turquoise** for highlights and interactive accents.
- **Soft white** for primary text.
- **Neutral gray** for supporting information.

The design prioritizes strong typography, generous spacing, fitness photography, subtle depth, and clear visual hierarchy.

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) (a current LTS version is recommended)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/LucasViniciusBermudes/VITE-Vyora-Website.git
cd VITE-Vyora-Website
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Vite will print the local development URL in the terminal (by default, `http://localhost:5173`).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local development server |
| `npm run build` | Runs TypeScript project checks and creates the production build |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |

## Deployment

The website is connected to Vercel:

- **Production:** [VYORA Website](https://vite-vyora-website-lucas-vinicius-bermudes-projects.vercel.app)
- **Production branch:** `main`
- **Development branch:** `development`

Changes should be developed and reviewed in `development` before being merged into `main` for production.

## Project status

**Website in active development.**

The current scope is the institutional website and brand presentation. Features such as account management, real workout data, progress synchronization, trainer-student workflows, and AI services require future application and backend implementation.

## Author

**Lucas Vinícius Bermudes**  
Front-End Developer

- GitHub: [@LucasViniciusBermudes](https://github.com/LucasViniciusBermudes)

---

<div align="center">

**VYORA**  
*Your evolution. Your way.*

</div>
