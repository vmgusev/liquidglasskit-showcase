# Engineering notes

Technical context for the public showcase and published React core.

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

The private development workspace has checks for builds, TypeScript, Vitest, package installation and sharded browser scenarios. Public package-consumer checks are described below.

Current priorities: stabilize beta APIs, keep the published-package boundary explicit, expand accessibility and device validation, and develop reusable examples. There are no promised release dates.


## Demo context

The films use real kit components, illustrative data and editorial animation.
They are frame-controlled product showcases. Authentication, payments, uploads
and financial data belong to the consuming application's backend.

## Public verification

The public `Package smoke` workflow checks installation, CSS exports and server
rendering of the README example against React 18 and 19. The development monorepo
has a broader validation suite; the public badge reports only this repository's
package-consumer check.
