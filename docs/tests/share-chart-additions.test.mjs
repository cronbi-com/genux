import assert from 'node:assert/strict';
import test from 'node:test';
import { randomUUID } from 'node:crypto';
import { writeFile, unlink } from 'node:fs/promises';
import { mountPattern } from './harness.mjs';

// One behavior contract for the part-to-whole and comparison charts owned here: Funnel, Waterfall,
// Bullet and BidirectionalBar, all drawn on the shared ChartShare base. Rendered geometry belongs
// to the browser checks, not to jsdom.
async function mount(t, source) {
  const file = `docs/tests/.share-chart-${randomUUID()}.tsx`;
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

test('a funnel publishes every stage with its share and its drop, and refuses duplicate ids', async t => {
  const h = await mount(
    t,
    `import GenUXFunnel from '../src/react/GenUXFunnel';
    const stages=[{id:'visits',label:'Opened',value:4000},{id:'open',label:'Opened a record',value:1000}];
    export default function Demo(){const[broken,setBroken]=useState(false);
    return <GenUXProvider appearance="docs">
      <GenUXFunnel title="Review funnel" description="Stages of a review."
        stages={broken?[{id:'a',label:'One',value:1},{id:'a',label:'Two',value:1}]:stages} stageLabel="People"/>
      <button type="button" onClick={()=>setBroken(true)}>break</button>
    </GenUXProvider>}`,
  );
  const rows = rowsOf(h.document);
  assert.equal(rows.length, 2, 'every stage is a table row');
  assert.equal(rows[0]?.[0], 'Opened');
  // The share and the drop are derived, so the table carries both readings.
  assert.match(rows[1]?.at(-1) ?? '', /25% of the first stage/);
  assert.match(rows[1]?.at(-1) ?? '', /75% lost since the previous stage/);

  const reading = () => text(h.document.querySelector('.genux-share-reading'));
  assert.match(reading(), /^Opened:/, 'the first stage is read first');
  const radios = [...h.document.querySelectorAll('.genux-share-controls input')];
  assert.equal(radios.length, 2, 'the reading can be moved from the keyboard');
  await h.click(radios[1]);
  assert.match(reading(), /^Opened a record:/, 'choosing a stage moves the reading');

  // Broken data explains itself instead of drawing a guess.
  await h.click([...h.document.querySelectorAll('button')].find(b => text(b) === 'break'));
  assert.equal(
    text(h.document.querySelector('[role="alert"] span')),
    'Every part needs a unique id.',
  );
});

test('a waterfall derives its running total and a bullet derives the gap to the target', async t => {
  const h = await mount(
    t,
    `import GenUXWaterfall from '../src/react/GenUXWaterfall';import GenUXBullet from '../src/react/GenUXBullet';
    export default function Demo(){return <GenUXProvider appearance="docs">
      <div data-waterfall><GenUXWaterfall title="Records" description="Rises and falls." start={100}
        steps={[{id:'opened',label:'Opened',value:40},{id:'archived',label:'Archived',value:-15}]}/></div>
      <div data-bullet><GenUXBullet title="Targets" description="Against the target."
        measures={[{id:'reviews',label:'Reviews',value:90,target:100},{id:'decisions',label:'Decisions',value:120,target:100}]}/></div>
    </GenUXProvider>}`,
  );
  const waterfall = rowsOf(h.document.querySelector('[data-waterfall]'));
  assert.deepEqual(
    waterfall.map(row => [row[0], row[1], row[2]]),
    [
      ['Opened', '40', '140'],
      ['Archived', '-15', '125'],
      ['Closing total', '125', '125'],
    ],
    'the running total and the closing total are derived from the steps',
  );

  const bullet = rowsOf(h.document.querySelector('[data-bullet]'));
  assert.equal(bullet[0]?.[1], '90');
  assert.equal(bullet[0]?.[2], '100', 'the target is published beside the amount');
  assert.match(bullet[0]?.at(-1) ?? '', /10 short/, 'a measure below its target states the gap');
  assert.match(bullet[1]?.at(-1) ?? '', /20 above it/, 'a measure above its target states the gap');
});

test('a bidirectional bar shares one extent and states which side leads', async t => {
  const h = await mount(
    t,
    `import GenUXBidirectionalBar from '../src/react/GenUXBidirectionalBar';
    export default function Demo(){return <GenUXProvider appearance="docs">
      <GenUXBidirectionalBar title="Reviews" description="Opened and closed." leftLabel="Opened" rightLabel="Closed"
        rows={[{id:'design',label:'Design',value:100,counterValue:60},{id:'eng',label:'Engineering',value:50,counterValue:80},{id:'content',label:'Content',value:70,counterValue:70}]}/>
    </GenUXProvider>}`,
  );
  const headers = [...h.document.querySelectorAll('thead th')].map(cell => text(cell));
  assert.ok(headers.includes('Opened') && headers.includes('Closed'), 'both sides head a column');
  const rows = rowsOf(h.document);
  assert.match(rows[0]?.at(-1) ?? '', /Opened leads by 40/);
  assert.match(rows[1]?.at(-1) ?? '', /Closed leads by 30/);
  assert.equal(rows[2]?.at(-1), 'Both sides are equal');

  // One shared extent: the widest amount on either side sets the reach for every bar.
  const widths = [...h.document.querySelectorAll('.genux-bidi-left, .genux-bidi-right')].map(node =>
    Number(node.getAttribute('width')),
  );
  assert.equal(Math.max(...widths), 48, 'the widest amount reaches the full half');
  assert.ok(
    Math.abs((widths[0] ?? 0) - 48) < 0.001 && Math.abs((widths[1] ?? 0) - 28.8) < 0.001,
    'both sides are measured against the same extent',
  );
});
