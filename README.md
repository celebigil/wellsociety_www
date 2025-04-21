# Well Society

A luxurious wellness center website built with Next.js 15, TailwindCSS, GSAP and Lenis smooth-scroll.

## Features

- Smooth animated scroll experience with Lenis
- Advanced animations with GSAP and ScrollTrigger
- Responsive design with Tailwind CSS
- Modern, luxurious UI design
- TypeScript for type safety

## Tech Stack

- Next.js 15
- TypeScript
- TailwindCSS v3 (JIT)
- GSAP 3 with plugins (ScrollTrigger, ScrollToPlugin, TextPlugin)
- Lenis for smooth scrolling

## Getting Started

First, install the dependencies:

```bash
# Using npm
npm install

# Using yarn
yarn

# Using pnpm
pnpm install
```

Then, run the development server:

```bash
# Using npm
npm run dev

# Using yarn
yarn dev

# Using pnpm
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `/app` - Next.js app directory
- `/components` - React components
- `/lib` - Utility functions and hooks
- `/public` - Static assets
- `/styles` - CSS and font files

## Adding Images

This project requires the following images in the `/public/images` directory:

- `ws-1.jpg` - Fixed background for Experience sections
- `ws-2.png` - Transparent woman for Membership
- `ws-3.png` - Four-women photo for Social Life

## Font Usage

The project uses the following fonts:

- "Matiere Condensed" - Headlines and active nav items
- "DIN" - Navigation, numbers, and UI elements
- "FT Regola Neue" - Body text

These fonts are loaded from `/styles/fonts/stylesheet.css`, which should be provided.

```sh
npm create astro@latest -- --template minimal
```

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/withastro/astro/tree/latest/examples/minimal)
[![Open with CodeSandbox](https://assets.codesandbox.io/github/button-edit-lime.svg)](https://codesandbox.io/p/sandbox/github/withastro/astro/tree/latest/examples/minimal)
[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/withastro/astro?devcontainer_path=.devcontainer/minimal/devcontainer.json)

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
