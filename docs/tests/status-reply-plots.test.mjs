import assert from 'node:assert/strict';
import test from 'node:test';
import { randomUUID } from 'node:crypto';
import { writeFile, unlink } from 'node:fs/promises';
import { mountPattern } from './harness.mjs';

async function render(t, source) {
  const path = 'docs/tests/.status-' + randomUUID() + '.tsx';
  await writeFile(path, source);
  t.after(() => unlink(path));
  const h = await mountPattern('default', path);
  t.after(() => h.dispose());
  return h;
}

test('loading labels and progress values survive a state change', async t => {
  const h = await render(
    t,
    `import {useState} from 'react';
import GenUXSpin from '../src/react/GenUXSpin'
import GenUXProgress from '../src/react/GenUXProgress'
export default function Demo(){const [busy,setBusy]=useState(true);return <><GenUXSpin spinning={busy} label="Importing"/><GenUXProgress label="Import" percent={busy?25:100}/><button onClick={()=>setBusy(false)}>Finish</button></>}`,
  );
  assert.equal(h.document.querySelector('[role=status]').textContent, 'Importing');
  assert.equal(h.document.querySelector('[role=progressbar]').getAttribute('aria-valuenow'), '25');
  await h.click(h.document.querySelector('button'));
  assert.equal(h.document.querySelector('[role=status]').textContent, '');
  assert.equal(h.document.querySelector('[role=progressbar]').getAttribute('aria-valuenow'), '100');
});
test('reply actions dispatch stable keys through named buttons', async t => {
  const h = await render(
    t,
    `import {useState} from 'react'
import GenUXActions from '../src/react/GenUXActions'
export default function Demo(){const [last,setLast]=useState(''); return <><GenUXActions items={[{key:'retry',label:'Try again'}]} onAction={setLast}/><output>{last}</output></>}`,
  );
  const button = h.document.querySelector('button');
  assert.equal(button.textContent, 'Try again');
  await h.click(button);
  assert.equal(h.document.querySelector('output').textContent, 'retry');
});
test('plots publish raw values and reject impossible inputs', async t => {
  const h = await render(
    t,
    `import GenUXPie from '../src/react/GenUXPie'
import GenUXHeatmap from '../src/react/GenUXHeatmap'
import GenUXGauge from '../src/react/GenUXGauge'
export default function Demo(){return <><GenUXPie title="Sales" description="Units" donut data={[{label:'North',value:7},{label:'South',value:3}]}/><GenUXHeatmap title="Hours" description="Count" columns={['AM','PM']} rows={[{label:'West',values:[0,12]}]}/><GenUXGauge title="Full" description="Level" percent={101} emptyText="Invalid level"/></>}`,
  );
  assert.deepEqual(
    [...h.document.querySelectorAll('tbody td')].map(x => x.textContent),
    ['7', '3', '0', '12'],
  );
  assert.equal(h.document.querySelector('[role=status]').textContent, 'Invalid level');
});
