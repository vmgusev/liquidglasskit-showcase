import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Button, ThemeScope } from '@vgusev/liquidglasskit';

const require = createRequire(import.meta.url);
for (const path of ['tokens.css', 'styles.css']) {
  const css = readFileSync(require.resolve(`@vgusev/liquidglasskit/${path}`), 'utf8');
  assert.ok(css.length > 100, `${path} must contain published styles`);
}
const html = renderToStaticMarkup(
  createElement(ThemeScope, { theme: 'light', material: 'glass-frost' },
    createElement(Button, { variant: 'glass' }, 'Build something clear')),
);
assert.match(html, /<button\b/);
assert.match(html, /Build something clear/);
assert.ok(!html.includes('[object Object]'));
console.log('Published package imports, CSS exports and README example render successfully.');
