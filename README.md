# Design System

A React and TypeScript component catalogue with design tokens, typography, icons, and light and dark themes. Storybook documents component variants and includes interaction examples.

## Run locally

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Open [Storybook](http://127.0.0.1:6006/) and use its theme toolbar to switch appearances.

`npm run build` checks types and builds the static catalogue into `storybook-static/`. Run `npm run lint` to check the source.

## Structure

- [Components](src/design-system/components) contains the UI primitives and their stories.
- [Tokens](src/design-system/tokens) defines colours, spacing, layout and motion.
- [Styles](src/design-system/styles.css) loads the tokens and shared base styles.
