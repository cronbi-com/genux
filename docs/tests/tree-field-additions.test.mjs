import assert from 'node:assert/strict';
import test from 'node:test';
import { randomUUID } from 'node:crypto';
import { writeFile, unlink } from 'node:fs/promises';
import { mountPattern } from './harness.mjs';

// One behavior contract for the Ant Design additions owned here: Tree, TreeSelect, Transfer,
// Mentions, Rate, ColorPicker, Divider and Watermark. Rendered geometry and paint belong to the
// browser checks, not to jsdom.
async function mount(t, source) {
  const file = `docs/tests/.tree-field-${randomUUID()}.tsx`;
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

test('a tree keeps selection, checks and open branches independent while a refused drag keeps every node', async t => {
  const h = await mount(
    t,
    `import GenUXTree from '../src/react/GenUXTree';import {moveNode} from '../src/react/GenUXTreeData';
    const data=[{key:'studio',label:'Studio',children:[{key:'design',label:'Design'},{key:'billing',label:'Billing',disabled:true}]},{key:'records',label:'Records',children:[{key:'active',label:'Active'}]}];
    export default function Demo(){const[key,setKey]=useState(null);const[checked,setChecked]=useState([]);const[open,setOpen]=useState(['studio']);
    return <GenUXProvider appearance="docs"><GenUXTree label="Sections" nodes={data} selectedKey={key} onSelect={setKey} checkedKeys={checked} onCheck={setChecked} expandedKeys={open} onExpand={setOpen}/>
    <output>{String(key)+'|'+checked.join()+'|'+open.join()}</output>
    <output data-move>{moveNode(data,'studio','design','inside').map(n=>n.key).join()}</output></GenUXProvider>}`,
  );
  const output = () => text(h.document.querySelector('output'));
  const item = name =>
    [...h.document.querySelectorAll('.ant-tree-treenode')].find(node => text(node).includes(name));
  const title = name => item(name)?.querySelector('.ant-tree-node-content-wrapper');

  assert.equal(h.document.querySelector('[role="group"]').getAttribute('aria-label'), 'Sections');
  await h.click(title('Design'));
  assert.equal(output(), 'design||studio', 'selection is immediate and leaves checks alone');
  await h.click(title('Billing'));
  assert.equal(output(), 'design||studio', 'an unavailable node never becomes the selection');

  // Checking a branch conducts to its available children without touching the selection.
  await h.click(item('Studio').querySelector('.ant-tree-checkbox'));
  assert.equal(output().split('|')[0], 'design', 'a check is not a selection');
  assert.ok(output().split('|')[1].includes('design'), 'the check conducts to the child');

  // Closing the branch keeps the selection and the checks.
  await h.click(item('Studio').querySelector('.ant-tree-switcher'));
  const [selected, checks, open] = output().split('|');
  assert.equal(selected, 'design');
  assert.ok(checks.includes('design'));
  assert.equal(open, '', 'the branch closed');

  // A branch cannot be dropped inside its own descendant; the tree comes back unchanged.
  assert.equal(
    text(h.document.querySelector('[data-move]')),
    'studio,records',
    'a refused move returns the same tree',
  );
});
