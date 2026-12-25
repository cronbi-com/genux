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
  // Native Select popups open on mousedown, not on click.
  const open = async control =>
    harness.act(async () => {
      control.dispatchEvent(
        new harness.window.MouseEvent('mousedown', { bubbles: true, cancelable: true, button: 0 }),
      );
    });
  return Object.assign(harness, { open });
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

test('TreeSelect commits only a chosen node, keeps the two value shapes apart and links its validation', async t => {
  const h = await mount(
    t,
    `import GenUXTreeSelect from '../src/react/GenUXTreeSelect';
    const data=[{key:'studio',label:'Studio',children:[{key:'studio-design',label:'Design'},{key:'studio-billing',label:'Billing',disabled:true}]},{key:'records',label:'Records',children:[{key:'records-design',label:'Design'}]}];
    export default function Demo(){const[one,setOne]=useState(null);const[many,setMany]=useState([]);
    return <GenUXProvider appearance="docs">
      <GenUXTreeSelect label="Destination" nodes={data} value={one} onChange={setOne} defaultExpandedKeys={['studio','records']} error={one?undefined:'Choose a destination.'}/>
      <GenUXTreeSelect multiple label="Areas" nodes={data} value={many} onChange={setMany} checkedStrategy="child" defaultExpandedKeys={['studio','records']}/>
      <output>{String(one)+'|'+many.join()}</output></GenUXProvider>}`,
  );
  const output = () => text(h.document.querySelector('output'));
  const field = name => h.document.querySelector(`input[id="${name}"]`);
  const single = [...h.document.querySelectorAll('label')].find(l => text(l) === 'Destination');
  const multiple = [...h.document.querySelectorAll('label')].find(l => text(l) === 'Areas');
  const input = label => field(label.getAttribute('for'));

  // The error message is linked to its own field and announced; the other field stays clean.
  const invalid = input(single);
  assert.equal(invalid.getAttribute('aria-invalid'), 'true');
  const described = invalid.getAttribute('aria-describedby').split(' ');
  const alert = described.map(id => h.document.getElementById(id)).find(n => n?.role === 'alert');
  assert.equal(text(alert), 'Choose a destination.');
  assert.equal(input(multiple).hasAttribute('aria-invalid'), false);

  // A closed popup stays in the document, so every lookup is scoped to the open one.
  const popup = () =>
    h.document.querySelector('.ant-select-dropdown:not(.ant-select-dropdown-hidden)');
  const node = name =>
    [...(popup()?.querySelectorAll('.ant-select-tree-node-content-wrapper') ?? [])].find(
      item => text(item) === name,
    );
  await h.open(invalid.closest('.ant-select'));
  await h.waitFor(() => !!node('Studio'), 'the branch popup opens');
  assert.equal(output(), 'null|', 'opening a branch commits nothing');
  await h.click(node('Billing'));
  assert.equal(output(), 'null|', 'an unavailable node is never committed');
  await h.click(node('Studio'));
  assert.equal(output(), 'studio|', 'a chosen branch is committed immediately');

  // Multiple mode reports an array, never the single string shape.
  const box = name =>
    node(name)?.closest('.ant-select-tree-treenode')?.querySelector('.ant-select-tree-checkbox');
  await h.open(input(multiple).closest('.ant-select'));
  await h.waitFor(() => !!box('Studio'), 'the check boxes appear');
  await h.click(box('Studio'));
  const [chosen, checked] = output().split('|');
  assert.equal(chosen, 'studio', 'the single field is untouched');
  assert.equal(checked, 'studio-design', 'the child strategy reports available leaves only');
});

test('a plain Divider leaves the accessibility tree while a named boundary stays announced', async t => {
  const h = await mount(
    t,
    `import GenUXDivider from '../src/react/GenUXDivider';
    export default function Demo(){return <GenUXProvider appearance="docs">
      <p>Before</p><GenUXDivider variant="dashed"/><p>After</p>
      <GenUXDivider text="Waiting items" textPlacement="start"/>
      <div className="genux-divider-row"><a href="#a">A</a><GenUXDivider orientation="vertical"/><a href="#b">B</a></div>
    </GenUXProvider>}`,
  );
  const separators = [...h.document.querySelectorAll('[role="separator"]')];
  assert.equal(separators.length, 3, 'native Divider always renders a separator');
  const hidden = separators.filter(node => node.closest('[aria-hidden="true"]'));
  assert.equal(hidden.length, 2, 'the plain and the vertical rails are decorative');
  const named = separators.find(node => !node.closest('[aria-hidden="true"]'));
  assert.equal(text(named), 'Waiting items', 'only the rail with text is announced');
  // A vertical rail never carries text, whatever a caller passes as placement.
  assert.equal(
    h.document.querySelector('.ant-divider-vertical').textContent,
    '',
    'the vertical rail has no text',
  );
});

test('Transfer names its move actions, reports only the chosen keys and translates every native string', async t => {
  const h = await mount(
    t,
    `import GenUXTransfer from '../src/react/GenUXTransfer';
    const items=[{key:'overview',label:'Overview'},{key:'reviews',label:'Reviews'},{key:'billing',label:'Billing',disabled:true}];
    export default function Demo(){const[chosen,setChosen]=useState([]);
    return <GenUXProvider appearance="docs"><GenUXTransfer label="Sections" items={items} value={chosen} onChange={setChosen}/>
    <output>{chosen.join()}</output></GenUXProvider>}`,
  );
  const output = () => text(h.document.querySelector('output'));
  const buttons = [...h.document.querySelectorAll('.ant-transfer-actions button')];
  assert.deepEqual(
    buttons.map(button => text(button)),
    ['Add to chosen', 'Return to available'],
    'the move actions are named, not bare arrows',
  );
  const box = name =>
    [...h.document.querySelectorAll('.genux-transfer-rows label')]
      .find(item => text(item).includes(name))
      ?.querySelector('input[type="checkbox"]');
  // GenUX owns the list body, so every check box is named by the item it checks.
  assert.equal(
    [...h.document.querySelectorAll('.genux-transfer-rows input[type="checkbox"]')].every(
      input => text(input.closest('label')).length > 0,
    ),
    true,
    'no check box ships without a name',
  );
  // An unavailable row cannot be checked, so the move action stays inactive.
  assert.equal(box('Billing').disabled, true);
  await h.click(box('Billing'));
  assert.equal(buttons[0].disabled, true, 'nothing is checked, so the move stays unavailable');
  await h.click(box('Reviews'));
  assert.equal(buttons[0].disabled, false);
  await h.click(buttons[0]);
  assert.equal(output(), 'reviews', 'only the chosen keys reach the host');
  assert.ok(
    text(h.document.querySelector('.genux-transfer [role="status"]')).includes('1'),
    'the chosen total is announced',
  );
});

test('Mentions keeps the typed text immediate and reports a person only on an explicit choice', async t => {
  const h = await mount(
    t,
    `import GenUXMentions from '../src/react/GenUXMentions';
    const people=[{value:'ayse',label:'Ayşe',detail:'Design review'},{value:'archive',label:'Archive team',disabled:true}];
    export default function Demo(){const[note,setNote]=useState('');const[tagged,setTagged]=useState([]);
    return <GenUXProvider appearance="docs"><GenUXMentions label="Note" value={note} onChange={setNote} options={people}
      onMention={o=>setTagged(l=>[...l,o.label])} error={note?undefined:'Write a sentence.'}/>
    <output>{note+'|'+tagged.join()}</output></GenUXProvider>}`,
  );
  const output = () => text(h.document.querySelector('output'));
  const label = [...h.document.querySelectorAll('label')].find(l => text(l) === 'Note');
  const field = h.document.getElementById(label.getAttribute('for'));
  assert.equal(field.tagName, 'TEXTAREA', 'the field is a real multiline control');
  assert.equal(field.getAttribute('aria-invalid'), 'true');

  // Typing is immediate and is never rewritten by the suggestion list.
  await h.type(field, 'Needs a decision from @');
  assert.equal(output().split('|')[0], 'Needs a decision from @');
  assert.equal(output().split('|')[1], '', 'typing alone reports no mention');
  // Native Mentions starts measuring on key-up, so the prefix key has to be released.
  await h.act(async () => {
    field.selectionStart = field.value.length;
    field.selectionEnd = field.value.length;
    field.dispatchEvent(
      new h.window.KeyboardEvent('keyup', { key: '@', code: 'Digit2', bubbles: true }),
    );
  });
  await h.waitFor(
    () => h.document.querySelectorAll('.ant-mentions-dropdown-menu-item').length > 0,
    'the name list opens on the prefix',
  );
  const row = name =>
    [...h.document.querySelectorAll('.ant-mentions-dropdown-menu-item')].find(item =>
      text(item).includes(name),
    );
  assert.ok(row('Ayşe'), 'the available person is offered');
  await h.click(row('Ayşe'));
  const [value, tagged] = output().split('|');
  assert.ok(value.includes('ayse'), 'the chosen tag is inserted into the text');
  assert.equal(tagged, 'Ayşe', 'an explicit choice reports the person once');
});

test('Rate keeps the score and its meaning in text and clamps a value outside the scale', async t => {
  const h = await mount(
    t,
    `import GenUXRate from '../src/react/GenUXRate';
    const meanings=['Unusable','Needs work','Acceptable','Good','Excellent'];
    export default function Demo(){const[score,setScore]=useState(0);
    return <GenUXProvider appearance="docs">
      <GenUXRate label="Usefulness" value={score} onChange={setScore} descriptions={meanings}/>
      <GenUXRate readOnly label="Average" value={99} onChange={()=>{}} descriptions={meanings}/>
      <output>{String(score)}</output></GenUXProvider>}`,
  );
  const groups = [...h.document.querySelectorAll('[role="radiogroup"]')];
  assert.equal(groups.length, 2, 'native Rate receives the forwarded group role');
  const named = id => text(h.document.getElementById(id));
  assert.equal(named(groups[0].getAttribute('aria-labelledby')), 'Usefulness');

  const status = index =>
    text(h.document.getElementById(groups[index].getAttribute('aria-describedby')));
  assert.match(
    status(0),
    /Not rated yet/,
    'an empty score says so instead of showing 0 stars only',
  );
  // A score beyond the scale is clamped, never rendered as an impossible value.
  assert.equal(status(1), '5 of 5 · Excellent');

  const stars = [...groups[0].querySelectorAll('[role="radio"]')];
  assert.equal(stars.length, 5);
  assert.equal(stars[2].getAttribute('aria-setsize'), '5');
  await h.click(stars[2].querySelector('div') ?? stars[2]);
  assert.equal(text(h.document.querySelector('output')), '3', 'the score updates immediately');
  assert.equal(status(0), '3 of 5 · Acceptable', 'the score and its meaning stay in text');
});

test('ColorPicker commits only a complete hex value and announces a preset by its name', async t => {
  const h = await mount(
    t,
    `import GenUXColorPicker from '../src/react/GenUXColorPicker';
    const presets=[{label:'Brand',colors:['#2F6FEB','#1F9D55'],names:['Studio blue','Release green']}];
    export default function Demo(){const[color,setColor]=useState('#2F6FEB');
    return <GenUXProvider appearance="docs"><GenUXColorPicker allowClear label="Collection colour" value={color} onChange={setColor} presets={presets}/>
    <output>{String(color)}</output></GenUXProvider>}`,
  );
  const output = () => text(h.document.querySelector('output'));
  const hex = h.document.querySelector('.genux-color-picker-hex input');
  const status = h.document.querySelector('.genux-color-picker [role="status"]');
  assert.equal(hex.value, '#2F6FEB', 'the committed colour is readable as text');
  assert.equal(text(status), 'Chosen colour: Studio blue (#2F6FEB)');

  // A partial value stays in the field and never commits a guessed colour.
  await h.type(hex, '#1F9');
  assert.equal(output(), '#2F6FEB', 'an incomplete hex keeps the committed colour');
  assert.equal(hex.getAttribute('aria-invalid'), 'true');
  await h.type(hex, '#1f9d55');
  assert.equal(output(), '#1F9D55', 'a complete hex commits in upper case');
  assert.equal(text(status), 'Chosen colour: Release green (#1F9D55)');
  assert.equal(hex.hasAttribute('aria-invalid'), false);

  // An unnamed colour falls back to the value itself rather than an empty announcement.
  await h.type(hex, '#123456');
  assert.equal(text(status), 'Chosen colour: #123456');
});

test('Watermark states its status in text and paints nothing when no line is supplied', async t => {
  const h = await mount(
    t,
    `import GenUXWatermark from '../src/react/GenUXWatermark';
    export default function Demo(){return <GenUXProvider appearance="docs">
      <GenUXWatermark lines={['Draft','  ']} note="This record is a draft."><p>Marked body</p></GenUXWatermark>
      <GenUXWatermark lines={[]} note="This record is published."><p>Plain body</p></GenUXWatermark>
    </GenUXProvider>}`,
  );
  const areas = [...h.document.querySelectorAll('.genux-watermark')];
  assert.equal(areas.length, 2);
  const note = area => text(h.document.getElementById(area.getAttribute('aria-describedby')));
  assert.equal(note(areas[0]), 'This record is a draft.', 'the status exists as a sentence');
  // Without a line the component says so rather than linking an empty note.
  assert.equal(note(areas[1]), 'This area carries no watermark.');
  // The marked content is never replaced by the overlay.
  const surface = areas[0].querySelector('.genux-watermark-surface');
  assert.equal(text(surface.querySelector('p')), 'Marked body');
});
