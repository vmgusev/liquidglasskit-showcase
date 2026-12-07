# Liquid Glass Kit

**Build React interfaces with depth — glass materials, expressive interactions and a coherent design system.**

[![Package smoke](https://github.com/vmgusev/liquidglasskit-showcase/actions/workflows/package-smoke.yml/badge.svg?branch=main)](https://github.com/vmgusev/liquidglasskit-showcase/actions/workflows/package-smoke.yml)
[![npm beta](https://img.shields.io/npm/v/%40vgusev%2Fliquidglasskit/beta?label=npm%20beta)](https://www.npmjs.com/package/@vgusev/liquidglasskit)
[![MIT core](https://img.shields.io/badge/core-MIT-blue)](LICENSE)

[**Live demo ↗**](https://liquidglasskit.ru/) · [Components](https://liquidglasskit.ru/components) · [npm](https://www.npmjs.com/package/@vgusev/liquidglasskit) · [For agents](https://liquidglasskit.ru/llms.txt)

[![Liquid Glass Kit: lamp login, checkout motion and finance workspace](assets/liquid-glass-interactions.gif)](https://liquidglasskit.ru/)

**110 components in the live catalog · React 18.2 / 19 · TypeScript · Free MIT core**

From a single button to a complete workspace, Liquid Glass Kit brings components, materials, tokens and themes into one visual language. A machine-readable catalog gives coding agents the imports, examples and API information they need to work with the kit.

Built by [Vladislav Gusev](https://github.com/vmgusev). Install the React core from npm and explore the product here.

## See it in motion

| Demo | Interaction | Try it live |
| --- | --- | --- |
| [Lamp login](assets/lamp-v4.mp4) | Pull the cord, reveal the form | [Open](https://liquidglasskit.ru/examples/lamp-login) |
| [Checkout](assets/checkout-v4.mp4) | Turn a button into a confirmation | [Open](https://liquidglasskit.ru/examples/checkout-animation) |
| [Search](assets/search-v4.mp4) | Type and reveal a collection | [Open](https://liquidglasskit.ru/examples/search-flight) |
| [Upload](assets/upload-v4.mp4) | Move through selection, progress and completion | [Open](https://liquidglasskit.ru/examples/upload-animation) |
| [Finance workspace](assets/finance-v4.mp4) | Explore a complete responsive layout | [Open](https://liquidglasskit.ru/examples/finance-kit-dashboard) |

## Start building

In an existing React application:

```sh
npm install @vgusev/liquidglasskit@beta react react-dom
```

Import tokens before component styles in your application entry point:

```tsx
import '@vgusev/liquidglasskit/tokens.css';
import '@vgusev/liquidglasskit/styles.css';
import { Button, ThemeScope } from '@vgusev/liquidglasskit';

export function Example() {
  return (
    <ThemeScope theme="light" material="glass-frost">
      <Button variant="glass">Build something clear</Button>
    </ThemeScope>
  );
}
```

[Browse components](https://liquidglasskit.ru/components) · [Explore examples](https://liquidglasskit.ru/examples/glass-dashboard) · [Add charts](https://www.npmjs.com/package/@vgusev/liquidglasskit-charts)

## What you get

| Layer | What it provides |
| --- | --- |
| React components | Typed building blocks for forms, navigation, feedback, data and layouts |
| Materials & tokens | Shared CSS variables, glass treatments and scoped themes |
| Examples | Complete interface studies to adapt to your own application |
| Agent resources | [Registry](https://liquidglasskit.ru/registry.json), [API metadata](https://liquidglasskit.ru/api.json), [recipes](https://liquidglasskit.ru/recipes.json) and [llms.txt](https://liquidglasskit.ru/llms.txt) |

## Built to integrate

The development workspace separates **tokens → React components → registry and documentation**. The Next.js site uses those packages directly. Typed metadata keeps component imports, examples and API contracts discoverable for developers and tools.

The public [Package smoke workflow](https://github.com/vmgusev/liquidglasskit-showcase/actions/workflows/package-smoke.yml) installs the published beta, resolves its CSS exports and renders the example above with React 18 and 19. [Releases](https://github.com/vmgusev/liquidglasskit-showcase/releases) track the public showcase and its verified npm version.

## Beta notes

- **Beta:** component APIs and visual treatments are evolving. Use the `@beta` npm tag.
- **Accessibility:** keyboard, focus and visual accessibility coverage varies by component and browser.
- **Catalog coverage:** the live catalog is broader than the published core. The [registry](https://liquidglasskit.ru/registry.json) lists the verified release and workspace-only components.

Implementation details, rendering considerations and demo context are in [Engineering notes](docs/engineering-notes.md).

## Feedback & license

[Report a bug or suggest an improvement](https://github.com/vmgusev/liquidglasskit-showcase/issues). See [CONTRIBUTING.md](CONTRIBUTING.md) for reproduction details.

The free React core, code examples and documentation are **[MIT-licensed](LICENSE)**. See [NOTICE](NOTICE) for media, Pro and third-party scope.

[**Explore Liquid Glass Kit ↗**](https://liquidglasskit.ru/) · [Contact the author](https://github.com/vmgusev)
