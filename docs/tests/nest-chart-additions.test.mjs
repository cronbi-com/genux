import assert from 'node:assert/strict';
import test from 'node:test';
import { randomUUID } from 'node:crypto';
import { writeFile, unlink } from 'node:fs/promises';
import { mountPattern } from './harness.mjs';

// One behavior contract for the hierarchy charts owned here: Treemap, Sunburst and CirclePacking,
// all drawn on the shared ChartNest base. Rendered geometry belongs to the browser checks.
async function mount(t, source) {
  const file = `docs/tests/.nest-chart-${randomUUID()}.tsx`;
  await writeFile(
    file,
    `import {useState} from 'react';import GenUXProvider from '../src/react/GenUXProvider';\n${source}`,
  );
  t.after(() => unlink(file));
  const harness = await mountPattern('default', file);
  t.after(async () => {
    await new Promise(resolve => setTimeout(resolve, 50));
    await harness.dispose();
  });
  return harness;
}
const text = node => node?.textContent.trim();
const rowsOf = scope =>
  [...scope.querySelectorAll('tbody tr')].map(row =>
    [...row.querySelectorAll('th, td')].map(cell => text(cell)),
  );

const TREE = `[{id:'studio',label:'Studio',children:[{id:'design',label:'Design',value:300},{id:'engineering',label:'Engineering',value:500}]},{id:'content',label:'Content',value:200}]`;

test('a treemap sums every branch, names each part by its trail and refuses a negative amount', async t => {
  const h = await mount(
    t,
    `import GenUXTreemap from '../src/react/GenUXTreemap';
    export default function Demo(){const[broken,setBroken]=useState(false);
    return <GenUXProvider appearance="docs">
      <GenUXTreemap title="Records" description="Shares as areas." valueLabel="Records"
        nodes={broken?[{id:'a',label:'One',value:-5}]:${TREE}}/>
      <button type="button" onClick={()=>setBroken(true)}>break</button>
    </GenUXProvider>}`,
  );
  const rows = rowsOf(h.document);
  assert.deepEqual(
    rows.map(row => [row[0], row[1], row[2]]),
    [
      ['Studio', '800', '80%'],
      ['Studio / Design', '300', '30%'],
      ['Studio / Engineering', '500', '50%'],
      ['Content', '200', '20%'],
    ],
    'a branch is the sum of its children and every part carries its share of the whole',
  );

  // The control list carries the level, so depth is readable without colour.
  const depths = [...h.document.querySelectorAll('.genux-nest-controls label')].map(node =>
    node.getAttribute('data-depth'),
  );
  assert.deepEqual(depths, ['0', '1', '1', '0']);

  const reading = () => text(h.document.querySelector('.genux-nest-reading'));
  assert.match(reading(), /^Studio: Records 800/);
  const radios = [...h.document.querySelectorAll('.genux-nest-controls input')];
  await h.click(radios[2]);
  assert.match(reading(), /^Studio \/ Engineering: Records 500/);

  await h.click([...h.document.querySelectorAll('button')].find(b => text(b) === 'break'));
  assert.equal(
    text(h.document.querySelector('[role="alert"] span')),
    'An area cannot show a negative amount.',
  );
});

test('a sunburst gives every level its own ring and a circle packing scales area, not width', async t => {
  const h = await mount(
    t,
    `import GenUXSunburst from '../src/react/GenUXSunburst';import GenUXCirclePacking from '../src/react/GenUXCirclePacking';
    export default function Demo(){return <GenUXProvider appearance="docs">
      <div data-sunburst><GenUXSunburst title="Rings" description="Levels as rings." nodes={${TREE}}/></div>
      <div data-packing><GenUXCirclePacking title="Groups" description="Groups inside groups."
        nodes={[{id:'big',label:'Big',value:400},{id:'small',label:'Small',value:100}]}/></div>
    </GenUXProvider>}`,
  );
  // Four parts over two levels means four segments, each on the ring of its own depth.
  const segments = [...h.document.querySelectorAll('[data-sunburst] path')];
  assert.equal(segments.length, 4);
  assert.equal(
    segments.filter(node => node.classList.contains('genux-sunburst-branch')).length,
    1,
    'only the branch is drawn as a branch',
  );

  // Four times the amount is twice the radius, because the area carries the value.
  const radii = [...h.document.querySelectorAll('[data-packing] circle')].map(node =>
    Number(node.getAttribute('r')),
  );
  assert.equal(radii.length, 2);
  const [big, small] = radii.toSorted((a, b) => b - a);
  assert.ok(
    Math.abs(big / small - 2) < 0.001,
    `four times the amount doubles the radius, got ${big} and ${small}`,
  );
});
