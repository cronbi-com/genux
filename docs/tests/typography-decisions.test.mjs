import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { build } from 'esbuild';

const compiled = await build({
  entryPoints: ['docs/src/data/typography-decisions.ts'],
  bundle: true,
  format: 'esm',
  write: false,
});
const model = await import(
  `data:text/javascript;base64,${Buffer.from(compiled.outputFiles[0].text).toString('base64')}`
);
const decisions = Object.fromEntries(
  await Promise.all(
    model.typographyProducts.map(async ({ id }) => [
      id,
      JSON.parse(
        await readFile(
          new URL(`../src/data/typography-decisions/${id}.json`, import.meta.url),
          'utf8',
        ),
      ),
    ]),
  ),
);
const reports = model.typographyProducts.flatMap(({ id }) =>
  model.typographyFamilies.map(family => ({
    product: id,
    report: model.typographyReport(decisions[id], id, family.id, '2026-12-28T00:00:00.000Z'),
  })),
);

test('every approved screen carries the same known roles', () => {
  const known = new Set(model.typographyRoles.map(role => role.id));
  for (const [product, { screens }] of Object.entries(decisions)) {
    const expected = Object.keys(Object.values(screens)[0]).sort();
    for (const role of expected) assert.ok(known.has(role), `${product} ${role}`);
    for (const [screen, roles] of Object.entries(screens))
      assert.deepEqual(Object.keys(roles).sort(), expected, `${product} ${screen}`);
  }
});

test('approved styles keep the published type rules', () => {
  for (const { product, report } of reports)
    for (const { widthPx, roles } of report.contexts[product].devices) {
      const place = `${product} ${report.family} ${widthPx}`;
      for (const [role, style] of Object.entries(roles)) {
        assert.ok(style.fontSizePx >= 14 && style.fontWeight >= 300, `${place} ${role}`);
        for (const color of Object.values(style.color))
          assert.match(color, /^#([0-9a-f]{2})\1\1$/, `${place} ${role}`);
      }
      for (let level = 2; level <= 6; level++)
        assert.ok(roles[`h${level}`].fontSizePx <= roles[`h${level - 1}`].fontSizePx, place);
    }
});

test('a downloaded report holds every approved value of its scope', () => {
  const single = model.typographyReport(decisions.html, 'html', 'mobile', 'now', 390);
  assert.equal(single.format, 'genux-typography-device-group');
  assert.deepEqual(
    single.contexts.html.devices.map(device => [device.id, device.widthPx]),
    [['m390', 390]],
  );
  for (const { product, report } of reports)
    for (const device of report.contexts[product].devices) {
      const source = decisions[product].screens[`${report.family}-${device.widthPx}`];
      assert.equal(Object.keys(device.roles).length, Object.keys(source).length);
      for (const role of Object.values(device.roles)) {
        assert.equal(role.status, 'approved');
        assert.ok(Number.isFinite(Date.parse(role.approvedAt)));
      }
    }
});
