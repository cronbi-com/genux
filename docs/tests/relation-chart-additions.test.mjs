import assert from 'node:assert/strict';
import test from 'node:test';
import { randomUUID } from 'node:crypto';
import { writeFile, unlink } from 'node:fs/promises';
import { mountPattern } from './harness.mjs';

// One behavior contract for the relation charts owned here: Sankey, Venn and WordCloud. Rendered
// geometry belongs to the browser checks, not to jsdom.
async function mount(t, source) {
  const file = `docs/tests/.relation-chart-${randomUUID()}.tsx`;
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

test('a Sankey publishes every flow by name and refuses a loop instead of drawing one', async t => {
  const h = await mount(
    t,
    `import GenUXSankey from '../src/react/GenUXSankey';
    const nodes=[{id:'opened',label:'Opened'},{id:'review',label:'In review'},{id:'decided',label:'Decided'}];
    const links=[{from:'opened',to:'review',value:300},{from:'review',to:'decided',value:240}];
    export default function Demo(){const[loop,setLoop]=useState(false);
    return <GenUXProvider appearance="docs">
      <GenUXSankey title="Records" description="Through review." valueLabel="Records" nodes={nodes}
        links={loop?[...links,{from:'decided',to:'opened',value:10}]:links}/>
      <button type="button" onClick={()=>setLoop(true)}>loop</button>
    </GenUXProvider>}`,
  );
  const rows = rowsOf(h.document);
  assert.deepEqual(
    rows.map(row => [row[0], row[1]]),
    [
      ['Opened to In review', '300'],
      ['In review to Decided', '240'],
    ],
    'each flow is named by its source and target',
  );
  // The column order follows the flows: three nodes over three columns.
  const bars = [...h.document.querySelectorAll('.genux-sankey-node')];
  assert.deepEqual(
    [...new Set(bars.map(node => node.getAttribute('x')))].length,
    3,
    'each stage sits in its own column',
  );

  await h.click([...h.document.querySelectorAll('button')].find(b => text(b) === 'loop'));
  assert.equal(
    text(h.document.querySelector('[role="alert"] span')),
    'A flow cannot loop back on itself.',
  );
});

test('a Venn counts its regions from the actual members and refuses a fourth set', async t => {
  const h = await mount(
    t,
    `import GenUXVenn from '../src/react/GenUXVenn';
    const sets=[{id:'design',label:'Design',items:['Ayse','Deniz','Mert']},{id:'release',label:'Release',items:['Deniz','Mert','Kaan']}];
    export default function Demo(){const[extra,setExtra]=useState(false);
    return <GenUXProvider appearance="docs">
      <GenUXVenn title="Reviewers" description="By area."
        sets={extra?[...sets,{id:'c',label:'C',items:[]},{id:'d',label:'D',items:[]}]:sets}/>
      <button type="button" onClick={()=>setExtra(true)}>extra</button>
    </GenUXProvider>}`,
  );
  const rows = rowsOf(h.document);
  const byRegion = Object.fromEntries(rows.map(row => [row[0], row.slice(1)]));
  assert.deepEqual(
    byRegion['Only in Design and Release'],
    ['2', '50%', 'Deniz, Mert'],
    'the shared region is counted from the members themselves',
  );
  assert.deepEqual(byRegion['Only in Design'], ['1', '25%', 'Ayse']);
  assert.deepEqual(byRegion['Only in Release'], ['1', '25%', 'Kaan']);

  await h.click([...h.document.querySelectorAll('button')].find(b => text(b) === 'extra'));
  assert.equal(
    text(h.document.querySelector('[role="alert"] span')),
    'A circle diagram can show at most three sets.',
  );
});

test('a word cloud keeps every word above the readable floor and publishes its count', async t => {
  const h = await mount(
    t,
    `import GenUXWordCloud from '../src/react/GenUXWordCloud';
    export default function Demo(){return <GenUXProvider appearance="docs">
      <GenUXWordCloud title="Notes" description="What reviewers write about." valueLabel="Count" minimumSize={8} maximumSize={40}
        words={[{id:'review',text:'review',value:100},{id:'archive',text:'archive',value:50},{id:'rare',text:'rare',value:1}]}/>
    </GenUXProvider>}`,
  );
  const rows = rowsOf(h.document);
  assert.deepEqual(
    rows.map(row => row[0]),
    ['review', 'archive', 'rare'],
    'the table is ordered from the most frequent word down',
  );
  assert.equal(rows[0]?.[1], '100');

  // A requested minimum below the project floor is raised back to it.
  const sizes = [...h.document.querySelectorAll('.genux-word')].map(node =>
    Number(node.style.fontSize.replace('px', '')),
  );
  assert.equal(Math.min(...sizes), 14, 'the smallest word stays at the 14 px floor');
  assert.equal(Math.max(...sizes), 40);
  assert.equal(
    h.document.querySelector('.genux-word-cloud').getAttribute('aria-hidden'),
    'true',
    'the cloud is decorative because the table already carries the words',
  );
});
