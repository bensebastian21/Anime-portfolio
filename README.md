# Ben Sebastian - Personal Portfolio

# 🏰 The Kingdom of Dreams | Developer Portfolio

An immersive, highly cinematic personal portfolio designed to take visitors on a continuous visual journey. Moving away from standard flat web design, this portfolio utilizes custom physics engines and layered parallax environments to create a living, breathing world that reacts to user interaction and scroll position.

## ✨ Key Features
* **Global Wind Physics:** A unified physics system that synchronizes background clouds, drifting firefly particles, and foreground grass sway to a single wind direction.
* **Cinematic Scroll Transitions:** Framer Motion is used to aggressively scale environmental layers to create seamless, immersive transitions between sections without hard cuts.
* **Dynamic Parallax:** Multi-layered environments (far, mid, and near depths) that respond to mouse movement and scrolling to create immense depth of field.
* **Component-based Architecture**: built using React components for maintainable and scalable code.

## Technology Stack

### Core Frameworks
- **[Next.js](https://nextjs.org/)** (v16) - React framework for server-rendered applications and routing.
- **[React](https://reactjs.org/)** (v19) - A JavaScript library for building user interfaces.
- **[TypeScript](https://www.typescriptlang.org/)** - For type-safe code and improved developer experience.

### Styling & UI
- **[Tailwind CSS](https://tailwindcss.com/)** (v4) - A utility-first CSS framework for rapid UI development.
- **[Framer Motion](https://www.framer.com/motion/)** - A production-ready motion library for React for complex UI animations.
- **[GSAP](https://gsap.com/)** - Professional-grade JavaScript animation for web.
- **[Lucide React](https://lucide.dev/)** - A beautiful and consistent icon toolkit.

### Utilities
- **[clsx](https://github.com/lukeed/clsx)** & **[tailwind-merge](https://github.com/dcastil/tailwind-merge)** - Utilities for constructing conditional `className` strings and merging tailwind classes without style conflicts.

## Project Structure

```text
portfolio-web/
├── design/                 # Assets, moodboards, and design reference folders
├── src/
│   ├── app/                # Next.js App Router (Pages, Layout, API Routes)
│   ├── components/
│   │   ├── sections/       # Major page sections (Hero, About, Projects, etc.)
│   │   └── ui/             # Reusable UI components & animation wrappers
│   └── lib/                # Utility functions (e.g., tailwind class merger)
└── public/                 # Static assets
```

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/bensebastian21/portfolio.git
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env` file in the root directory and add your GitHub token to fetch stats without hitting rate limits:
   ```env
   GITHUB_TOKEN=your_personal_access_token_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the portfolio.

## Scripts

- `npm run dev`: Starts the Next.js development server.
- `npm run build`: Builds the app for production.
- `npm run start`: Starts the production server.
- `npm run lint`: Runs ESLint to catch and fix code issues.

## Author

**Ben Sebastian**
- GitHub: [@bensebastian21](https://github.com/bensebastian21)
- LinkedIn: [Ben Sebastian](https://www.linkedin.com/in/bensebastian21)
