# Liquid Glass Kit

**A React UI system for interfaces with depth — glass materials, design tokens, themes and a machine-readable component catalog.**

[**Live demo ↗**](https://liquidglasskit.ru/) · [Components](https://liquidglasskit.ru/components) · [npm](https://www.npmjs.com/package/@vgusev/liquidglasskit) · [For agents](https://liquidglasskit.ru/llms.txt)

[![Liquid Glass Kit: dark analytics, light finance and interactive glass controls](assets/liquid-glass-showcase.gif)](https://liquidglasskit.ru/)

110 components in the live catalog · React 18.2 / 19 · TypeScript · Free MIT core · Beta

Built by [Vladislav Gusev](https://github.com/vmgusev). This is the public product showcase; the development monorepo is private. Install the published core from npm to use it in your application.

## See it in motion

| Aurora · analytics | Pearl · finance | Glass controls |
| --- | --- | --- |
| [Watch the film](assets/aurora.mp4) | [Watch the film](assets/pearl.mp4) | [Watch the film](assets/controls.mp4) |
| Dark glass, charts and layered surfaces | A light material treatment with financial demo data | Switches, sliders and component states |

These films use real kit components with illustrative data and editorial animation. They are product showcases, not recordings of production customers or a promise of built-in dashboard animation.

**Try the working examples:** [Glass dashboard](https://liquidglasskit.ru/examples/glass-dashboard) · [Finance workspace](https://liquidglasskit.ru/examples/finance-kit-dashboard).

## More than a blur effect

| Layer | What it provides |
| --- | --- |
| Components | Typed React building blocks for forms, navigation, feedback, data and application layouts |
| Materials & tokens | Shared CSS variables and glass treatments, with theme scopes for composition |
| Examples | Complete interface studies that show how individual components work together |
| Agent resources | [Component registry](https://liquidglasskit.ru/registry.json), [API metadata](https://liquidglasskit.ru/api.json), [recipes](https://liquidglasskit.ru/recipes.json) and [llms.txt](https://liquidglasskit.ru/llms.txt) |
| Validation | Component tests, package-consumer checks and browser scenarios in the development workspace |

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

Use the explicit `@beta` tag. APIs and visual treatments are still evolving. Charts are available as a separate package, [`@vgusev/liquidglasskit-charts`](https://www.npmjs.com/package/@vgusev/liquidglasskit-charts).

### Catalog ≠ installed package

The live catalog contains 110 components as checked on December 7, 2026. It includes workspace components that may not be in the published npm beta. The [registry's `lastVerifiedRelease`](https://liquidglasskit.ru/registry.json) records the verified package version and workspace-only differences. Check it before copying an example. Installing the core does not install every showcased dashboard, private Pro prototype or the separate icons package.

## How it is built

The development workspace separates **tokens → React components → registry and documentation**. The Next.js site consumes those packages to keep examples close to the implementation. Typed registry entries carry imports, examples and limitations; generated API metadata helps tools discover component contracts.

Application state and data remain application-owned. Layouts and visual components do not connect to financial services or supply a backend. This keeps the UI usable with different data sources and application architectures.

## Accessibility

Glass must remain readable. The workspace includes keyboard and focus scenarios, axe checks, contrast baselines, RTL checks and targeted reduced-motion, reduced-transparency and forced-colors scenarios. Coverage varies by component and browser.

These checks are not a blanket WCAG certification. Test your own content, backgrounds, themes and assistive-technology flows. Use an opaque treatment when transparency compromises readability; optional refraction renders differently across browser engines.

## Performance

Blur and SVG refraction have a rendering cost that depends on surface area, overlap, background motion, device and browser. Avoid stacking large animated glass layers without profiling your target hardware.

No universal FPS or mobile GPU benchmark is claimed here. The project includes targeted browser checks and separate chart benchmarks; those do not establish the rendering cost of an entire consuming application.

## Engineering & next steps

The private development workspace has a GitHub Actions workflow for builds, TypeScript, Vitest, package-install checks and sharded browser scenarios. This showcase does not claim that a particular CI run is green.

Current priorities: stabilize beta APIs, keep the published-package boundary explicit, expand accessibility and device validation, and develop reusable examples. There are no promised release dates.

## Feedback & licensing

[Report a bug or suggest an improvement](https://github.com/vmgusev/liquidglasskit-showcase/issues). Include the package version, browser, reproduction and expected behavior. See [CONTRIBUTING.md](CONTRIBUTING.md).

The **published free React core is MIT-licensed**; consult the license included in that npm package. That license does not automatically cover every item shown on the site, private Pro prototypes, icons or the promotional media in this repository. No additional media license is granted here.

[**Explore Liquid Glass Kit ↗**](https://liquidglasskit.ru/) · [Author](https://github.com/vmgusev)
