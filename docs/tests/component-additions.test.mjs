import assert from 'node:assert/strict';
import test from 'node:test';
import { randomUUID } from 'node:crypto';
import { writeFile, unlink } from 'node:fs/promises';
import { mountPattern } from './harness.mjs';

// One behavior contract for the Ant Design additions: Layout, Menu, Tabs, Grid, Flex, Space, Affix
// and Anchor, plus the Ant Design X set: XProvider, Welcome, Prompts and Think, and the
// diagram set on Ant Design Charts. Rendered geometry and paint belong to the browser checks, not to jsdom.
async function mount(t, source) {
  const file = `docs/tests/.component-additions-${randomUUID()}.tsx`;
  await writeFile(
    file,
    `import {useState} from 'react';import GenUXProvider from '../src/react/GenUXProvider';\n${source}`,
  );
  t.after(() => unlink(file));
  const harness = await mountPattern('default', file);
  t.after(async () => {
    // Menu's overflow observer posts through a MessageChannel; let it land while window exists.
    await new Promise(resolve => setTimeout(resolve, 50));
    await harness.dispose();
  });
  // Browsers always send `code`; native Tabs read only that field.
  const press = (target, key) =>
    harness.act(() =>
      target.dispatchEvent(
        new harness.window.KeyboardEvent('keydown', {
          key,
          code: key,
          bubbles: true,
          cancelable: true,
        }),
      ),
    );
  return Object.assign(harness, { press });
}
const text = node => node?.textContent.trim();

test('a Layout sider collapses its Menu while names, selection and the focused toggle survive', async t => {
  const h = await mount(
    t,
    `import {GenUXLayout,GenUXLayoutContent,GenUXLayoutSider} from '../src/react/GenUXLayout';import GenUXMenu from '../src/react/GenUXMenu';
    export default function Demo(){const[key,setKey]=useState('home');const[log,setLog]=useState([]);return <GenUXProvider appearance="docs"><GenUXLayout><GenUXLayoutSider label="Workspace" collapsible onCollapsedChange={c=>setLog(l=>[...l,c])}><GenUXMenu label="Sections" selectedKey={key} onSelect={setKey} items={[{key:'home',label:'Home',icon:'house'},{key:'team',label:'Team',icon:'users'},{key:'locked',label:'Billing',icon:'lock-simple',disabled:true}]}/></GenUXLayoutSider><GenUXLayoutContent>Body</GenUXLayoutContent></GenUXLayout><output>{key+':'+log.join()}</output></GenUXProvider>}`,
  );
  const output = () => text(h.document.querySelector('output'));
  const sider = h.document.querySelector('[aria-label="Workspace"]');
  const toggle = sider.querySelector('button[aria-expanded]');
  const item = name =>
    [...h.document.querySelectorAll('[role="menuitem"]')].find(
      node => text(node) === name || node.getAttribute('aria-label') === name,
    );
  assert.equal(h.document.querySelector('[role="menu"]').getAttribute('aria-label'), 'Sections');
  await h.click(item('Team'));
  await h.click(item('Billing'));
  assert.equal(output(), 'team:', 'a disabled item never becomes the selection');
  assert.equal(item('Team').getAttribute('aria-current'), 'page');
  assert.equal(item('Home').hasAttribute('aria-current'), false);
  assert.equal(toggle.getAttribute('aria-expanded'), 'true');
  assert.ok(toggle.getAttribute('aria-label') || text(toggle), 'the toggle has a name');
  toggle.focus();
  await h.click(toggle);
  assert.equal(output(), 'team:true', 'one collapse reports one change');
  const collapsed = sider.querySelector('button[aria-expanded]');
  assert.equal(collapsed.getAttribute('aria-expanded'), 'false');
  assert.ok(h.document.activeElement === collapsed, 'collapsing keeps focus on the toggle');
  assert.equal(item('Team').getAttribute('aria-current'), 'page', 'collapsed items keep names');
});

test('Tabs follow the keyboard, skip disabled tabs, keep panel drafts and close by name', async t => {
  const h = await mount(
    t,
    `import GenUXTabs from '../src/react/GenUXTabs';
    export default function Demo(){const[key,setKey]=useState('notes');const[keys,setKeys]=useState(['notes','files','log']);return <GenUXProvider appearance="docs"><GenUXTabs label="Record" variant="editable-card" activeKey={key} onChange={setKey} onRemove={k=>setKeys(l=>l.filter(x=>x!==k))} items={[{key:'notes',label:'Notes',children:<input aria-label="Draft"/>},{key:'files',label:'Files',disabled:true,children:'Files body'},{key:'log',label:'Log',closable:true,closeLabel:'Close Log',children:'Log body'}].filter(i=>keys.includes(i.key))}/><output>{key+':'+keys.join()}</output></GenUXProvider>}`,
  );
  const output = () => text(h.document.querySelector('output'));
  const tab = name =>
    [...h.document.querySelectorAll('[role="tab"]')].find(node => text(node) === name);
  assert.equal(h.document.querySelector('[role="tablist"]').getAttribute('aria-label'), 'Record');
  const draft = h.document.querySelector('[aria-label="Draft"]');
  draft.value = 'kept';
  await h.click(tab('Files'));
  assert.equal(output(), 'notes:notes,files,log');
  assert.equal(tab('Files').getAttribute('aria-disabled'), 'true');
  tab('Notes').focus();
  await h.press(tab('Notes'), 'ArrowRight');
  assert.ok(h.document.activeElement === tab('Log'), 'arrows skip the disabled tab');
  await h.press(tab('Log'), 'Enter');
  assert.equal(tab('Log').getAttribute('aria-selected'), 'true');
  const panel = h.document.getElementById(tab('Log').getAttribute('aria-controls'));
  assert.equal(panel.getAttribute('role'), 'tabpanel');
  assert.equal(text(panel), 'Log body');
  assert.ok(h.document.querySelector('[aria-label="Draft"]') === draft, 'the draft stays mounted');
  assert.equal(draft.value, 'kept');
  await h.click(h.document.querySelector('[aria-label="Close Log"]'));
  assert.equal(output(), 'log:notes,files', 'a named close action removes one tab');
});

test('Grid, Flex, Space, Affix and Anchor keep source order, group names and link semantics', async t => {
  const h = await mount(
    t,
    `import {GenUXCol,GenUXRow} from '../src/react/GenUXGrid';import GenUXFlex from '../src/react/GenUXFlex';import GenUXSpace,{GenUXSpaceCompact} from '../src/react/GenUXSpace';import GenUXAffix from '../src/react/GenUXAffix';import GenUXAnchor from '../src/react/GenUXAnchor';import GenUXButton from '../src/react/GenUXButton';
    export default function Demo(){return <GenUXProvider appearance="docs"><GenUXRow gap="md" data-case="grid"><GenUXCol span={{xs:24,md:16}}>Main</GenUXCol><GenUXCol span={{xs:24,md:8}}>Side</GenUXCol></GenUXRow><GenUXFlex as="ul" gap="sm" wrap data-case="flex"><li>One</li><li>Two</li></GenUXFlex><GenUXSpace gap="sm" separator="·" data-case="space"><span>A</span><span>B</span></GenUXSpace><GenUXSpaceCompact label="Page size"><GenUXButton text="Ten"/><GenUXButton text="Fifty"/></GenUXSpaceCompact><GenUXAffix offsetTop={0}><GenUXButton text="Save"/></GenUXAffix><GenUXAnchor label="On this page" items={[{key:'intro',href:'#intro',title:'Introduction'},{key:'api',href:'#api',title:'API',children:[{key:'props',href:'#props',title:'Props'}]},{key:'mail',href:'mailto:docs@example.com',title:'Write to us'}]}/><h2 id="intro">Introduction</h2><h2 id="api">API</h2><h3 id="props">Props</h3></GenUXProvider>}`,
  );
  const at = name => h.document.querySelector(`[data-case="${name}"]`);
  assert.deepEqual([...at('grid').children].map(text), ['Main', 'Side']);
  assert.equal(at('flex').tagName, 'UL');
  assert.deepEqual([...at('flex').children].map(text), ['One', 'Two']);
  assert.ok(at('space').querySelector('[aria-hidden="true"]'), 'a separator is decorative');
  const group = h.document.querySelector('[role="group"][aria-label="Page size"]');
  assert.equal(group.querySelectorAll('button').length, 2);
  const save = [...h.document.querySelectorAll('button')].filter(node => text(node) === 'Save');
  assert.equal(save.length, 1, 'an affixed action is never duplicated');
  const nav = h.document.querySelector('nav[aria-label="On this page"]');
  const links = [...nav.querySelectorAll('a')];
  assert.deepEqual(
    links.map(link => [text(link), link.getAttribute('href')]),
    [
      ['Introduction', '#intro'],
      ['API', '#api'],
      ['Props', '#props'],
      ['Write to us', 'mailto:docs@example.com'],
    ],
  );
  await h.click(links[1]);
  assert.deepEqual(
    links.map(link => link.getAttribute('aria-current')),
    [null, 'location', null, null],
    'exactly the current section link is marked',
  );
  const leave = new h.window.MouseEvent('click', { bubbles: true, cancelable: true });
  await h.act(() => links[3].dispatchEvent(leave));
  assert.equal(leave.defaultPrevented, false, 'an address outside the page opens as usual');
});

test('XProvider words, Welcome, Prompts and Think work with named native buttons', async t => {
  const h = await mount(
    t,
    `import GenUXXProvider,{useGenUXXText} from '../src/react/GenUXXProvider';import GenUXWelcome from '../src/react/GenUXWelcome';import GenUXPrompts from '../src/react/GenUXPrompts';import GenUXThink from '../src/react/GenUXThink';
    function Words(){return <output data-words>{useGenUXXText('Conversations').create+'|'+useGenUXXText('Sender').stopLoading}</output>}
    export default function Demo(){const[log,setLog]=useState([]);const add=v=>setLog(l=>[...l,v]);return <GenUXProvider appearance="docs"><GenUXXProvider messages={{Conversations:{create:'New question'}}}><Words/><GenUXWelcome title="Good morning" description="Ask about your orders."/><GenUXPrompts label="Suggestions" onSelect={p=>add(p.key)} items={[{key:'late',label:'Late orders'},{key:'team',label:'Team',items:[{key:'plan',label:'Plan the week',description:'Monday to Friday'},{key:'off',label:'Payroll',disabled:true}]}]}/><GenUXThink title="Checked two lists" onExpandedChange={v=>add('open='+v)}>Compared the dates.</GenUXThink></GenUXXProvider><output data-log>{log.join()}</output></GenUXProvider>}`,
  );
  const log = () => text(h.document.querySelector('[data-log]'));
  const button = name =>
    [...h.document.querySelectorAll('button')].find(node => text(node).startsWith(name));
  assert.equal(text(h.document.querySelector('[data-words]')), 'New question|Stop loading');
  assert.equal(text(h.document.querySelector('h4')), 'Good morning');
  const group = h.document.querySelector('[role="group"][aria-label="Suggestions"]');
  assert.equal(group.querySelectorAll('button').length, 3);
  const team = button('Plan the week').closest('[role="group"]');
  assert.equal(text(h.document.getElementById(team.getAttribute('aria-labelledby'))), 'Team');
  await h.click(button('Late orders'));
  await h.click(button('Plan the week'));
  await h.click(button('Payroll'));
  assert.equal(log(), 'late,plan', 'each press reports once and a disabled one never does');
  const toggle = button('Checked two lists');
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  toggle.focus();
  await h.click(toggle);
  assert.equal(log(), 'late,plan,open=true', 'one press opens the steps once');
  assert.equal(toggle.getAttribute('aria-expanded'), 'true');
  const steps = h.document.getElementById(toggle.getAttribute('aria-controls'));
  assert.equal(text(steps), 'Compared the dates.');
  assert.ok(h.document.activeElement === toggle, 'focus stays on the toggle');
});

test('diagrams keep nodes, branches and links usable by keyboard and complete in the table', async t => {
  const h = await mount(
    t,
    `import GenUXFlowGraph from '../src/react/GenUXFlowGraph';import GenUXIndentedTree from '../src/react/GenUXIndentedTree';
    const loop={id:'loop',label:'Loop',children:[]};loop.children.push(loop);
    export default function Demo(){const[log,setLog]=useState([]);return <GenUXProvider appearance="docs"><GenUXFlowGraph title="Refund" onSelect={id=>setLog(l=>[...l,id??'none'])} nodes={[{id:'ask',label:'Request',detail:'Customer'},{id:'pre-check',label:'Check'},{id:'pay',label:'Pay'}]} links={[{source:'ask',target:'pre-check'},{source:'pre-check',target:'pay',label:'Approved'}]}/><GenUXIndentedTree title="Files" defaultExpandLevel={0} data={{id:'root',label:'Project',children:[{id:'docs',label:'Docs',children:[{id:'plan',label:'Plan'}]}]}}/><GenUXFlowGraph title="Broken" nodes={[{id:'a',label:'A'}]} links={[{source:'a',target:'gone'}]}/><GenUXIndentedTree title="Endless" data={loop}/><output>{log.join()}</output></GenUXProvider>}`,
  );
  const output = () => text(h.document.querySelector('output'));
  const [flow, tree] = h.document.querySelectorAll('figure');
  const nodes = [...flow.querySelectorAll('ol button')];
  assert.deepEqual(
    nodes.map(node => node.tabIndex),
    [0, -1, -1],
    'one diagram is one Tab stop',
  );
  nodes[0].focus();
  await h.press(nodes[0], 'ArrowRight');
  assert.ok(h.document.activeElement === nodes[1], 'an arrow moves to the next node');
  const relation = h.document.getElementById(nodes[1].getAttribute('aria-describedby'));
  assert.match(text(relation), /Request.*Pay \(Approved\)/, 'a node tells both directions');
  await h.click(nodes[1]);
  await h.click(nodes[1]);
  assert.equal(output(), 'pre-check,none', 'each press reports once and a second one clears');
  assert.match(text(flow.querySelector('table')), /Request.*Customer.*Check.*Pay \(Approved\)/s);
  const branch = name =>
    [...tree.querySelectorAll('button[aria-expanded]')].find(node =>
      node.getAttribute('aria-label').includes(name),
    );
  assert.ok(!branch('Docs'), 'a closed branch keeps its nodes out of the drawing');
  assert.match(text(tree.querySelector('table')), /Docs.*Plan/s, 'the table stays complete');
  await h.click(branch('Project'));
  assert.equal(branch('Docs').getAttribute('aria-expanded'), 'false');
  const alerts = [...h.document.querySelectorAll('[role="alert"]')].map(text);
  assert.match(alerts[0], /Broken/);
  assert.match(alerts[1], /Endless/, 'a tree that contains itself is reported, not followed');
});
