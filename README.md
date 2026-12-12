# Todoroki UI

A personal design system and component collection by KoHaRxnP.

Todoroki UI is organized as a pnpm workspace. Framework adapters live in independent packages, while framework-agnostic foundations are kept in `@todoroki/core`.

## Packages

| Package | Purpose |
| --- | --- |
| `@todoroki/core` | Framework-independent tokens, utilities, and shared contracts |
| `@todoroki/react` | React components |
| `@todoroki/react-native` | React Native components |
| `@todoroki/vue` | Vue components |
| `@todoroki/geastack` | GeaStack components |
| `@todoroki/geajs` | GeaJS components |

## Showcase

The Astro showcase lives in `apps/showcase`.

## Development

Requirements: Node.js 22+ and pnpm 10+.

```sh
pnpm install
pnpm dev
pnpm build
pnpm test
```

## Language support

Packages are not TypeScript-only. Runtime implementation is authored in JavaScript by default, with declaration files added where useful so TypeScript consumers receive types without requiring TypeScript at runtime.

## Status

Early scaffold. APIs and visual foundations are expected to evolve.
