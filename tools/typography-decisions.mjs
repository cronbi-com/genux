/**
 * Merges GenUX Typography Studio exports into docs/src/data/typography-decisions/.
 *
 *   node tools/typography-decisions.mjs <file-or-folder> [...]
 *
 * Accepts full backups (genux-typography-decisions) and device reports
 * (genux-typography-device-group, single or in an array). Only approved values are kept, exactly as
 * they were approved. When two sources decide the same role on the same screen, the later argument wins.
 */
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { format, resolveConfig } from 'prettier';

const output = new URL('../docs/src/data/typography-decisions/', import.meta.url);
const contexts = ['html', 'admin', 'marketing', 'ecommerce', 'bi', 'ai'];
// Order is shared with styleFields in docs/src/data/typography-decisions.ts.
const fields = [
  ['fontSizePx', 'size'],
  ['fontFamily', 'ff'],
  ['fontWeight', 'w'],
  ['fontStyle', 'fst'],
  ['lineHeight', 'lh'],
  ['letterSpacingEm', 'ls'],
  ['wordSpacingEm', 'ws'],
  ['color', 'c'],
  ['textTransform', 'tt'],
  ['textDecoration', 'td'],
  ['numeric', 'num'],
  ['textAlign', 'ta'],
  ['textWrap', 'wrap'],
  ['maxWidthCh', 'mw'],
  ['lineClamp', 'clamp'],
  ['spaceBeforeEm', 'mt'],
  ['spaceAfterEm', 'mb'],
];
const optional = new Set(['maxWidthCh', 'lineClamp']);

function* approvedRoles(data) {
  if (data.format === 'genux-typography-device-group') {
    for (const [context, { devices }] of Object.entries(data.contexts))
      for (const device of devices)
        for (const [role, value] of Object.entries(device.roles))
          if (value.status === 'approved')
            yield {
              key: [context, data.family, device.widthPx, role],
              at: value.approvedAt,
              read: name => value[name],
            };
    return;
  }
  if (data.format !== 'genux-typography-decisions') throw new Error('Unknown typography export.');
  for (const [key, review] of Object.entries(data.workflow.reviews)) {
    const [context, family, width, role] = key.split(':');
    yield {
      key: [context, family, Number(width), role],
      at: review.at,
      // The applied size already includes the relative factor and the readable minimum.
      read: (name, short) =>
        name === 'fontSizePx' ? review.appliedFontSizePx : review.values[short],
    };
  }
}

async function jsonFiles(path) {
  if (!(await stat(path)).isDirectory()) return [path];
  const entries = await readdir(path, { withFileTypes: true, recursive: true });
  return entries
    .filter(entry => entry.isFile() && entry.name.endsWith('.json'))
    .map(entry => join(entry.parentPath, entry.name))
    .sort();
}

const merged = new Map();
let replaced = 0;
for (const argument of process.argv.slice(2))
  for (const path of await jsonFiles(argument))
    for (const data of [JSON.parse(await readFile(path, 'utf8'))].flat())
      for (const { key, at, read } of approvedRoles(data)) {
        const style = fields.map(([name, short]) => {
          const value = read(name, short);
          if (optional.has(name)) return value || null;
          if (value === undefined) throw new Error(`${path}: ${key.join(':')} has no ${name}`);
          return name === 'color' ? [value.light, value.dark] : value;
        });
        if (merged.has(key.join(':'))) replaced++;
        merged.set(key.join(':'), { key, at: new Date(at).toISOString(), style });
      }
if (!merged.size) throw new Error('No approved typography decision was found.');

await mkdir(output, { recursive: true });
for (const context of contexts) {
  const styles = [];
  const times = [];
  const screens = {};
  const index = (list, value) => {
    const text = JSON.stringify(value);
    const found = list.findIndex(item => JSON.stringify(item) === text);
    return found < 0 ? list.push(value) - 1 : found;
  };
  for (const { key, at, style } of merged.values()) {
    const [owner, family, width, role] = key;
    if (owner !== context) continue;
    (screens[`${family}-${width}`] ??= {})[role] = [index(styles, style), index(times, at)];
  }
  const ordered = Object.fromEntries(
    Object.entries(screens).sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true })),
  );
  const text = JSON.stringify({ styles, approvedAt: times, screens: ordered });
  // Same options as the repository format check, so a regenerated file never needs a second step.
  await writeFile(
    new URL(`${context}.json`, output),
    await format(text, { ...(await resolveConfig(output)), parser: 'json' }),
  );
  console.log(context, Object.keys(screens).length, 'screens', styles.length, 'styles');
}
console.log(merged.size, 'approved values,', replaced, 'replaced by a later source');
