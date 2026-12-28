import assert from 'node:assert/strict';
import test from 'node:test';
import { randomUUID } from 'node:crypto';
import { writeFile, unlink } from 'node:fs/promises';
import { mountPattern } from './harness.mjs';
import { findPriceTier } from '../src/data/price-tiers.ts';
import { createScanBuffer } from '../src/data/scan-buffer.ts';
import { readSla } from '../src/data/sla-clock.ts';
import { measureSms } from '../src/data/sms-segments.ts';
import {
  buildCombinations,
  countCombinations,
  countRemoved,
} from '../src/data/variant-combinations.ts';

// One contract for the commerce, messaging and operations compositions. Rendered geometry and
// paint belong to docs/browser/commerce-additions.spec.ts.
async function mount(t, source) {
  const file = `docs/tests/.commerce-${randomUUID()}.tsx`;
  await writeFile(
    file,
    `import {useState,useRef} from 'react';import * as G from '../../packages/genux/src/index';\n${source}`,
  );
  t.after(() => unlink(file));
  const h = await mountPattern('default', file);
  t.after(async () => {
    await new Promise(resolve => setTimeout(resolve, 50));
    await h.dispose();
  });
  const text = node => node?.textContent.trim();
  return Object.assign(h, {
    out: () => text(h.document.querySelector('output')),
    button: name =>
      [...h.document.querySelectorAll('button')].find(
        node => text(node) === name || node.getAttribute('aria-label') === name,
      ),
    type: (field, value) =>
      h.act(async () => {
        const proto =
          h.window[field.tagName === 'TEXTAREA' ? 'HTMLTextAreaElement' : 'HTMLInputElement']
            .prototype;
        Object.getOwnPropertyDescriptor(proto, 'value').set.call(field, value);
        field.dispatchEvent(new h.window.Event('input', { bubbles: true }));
      }),
  });
}

test('SMS segments, SLA states, price tiers and variant combinations follow their limits', () => {
  const parts = text => {
    const { segments, encoding } = measureSms(text);
    return `${encoding}:${segments}`;
  };
  const [plain, wide] = [parts('a').split(':')[0], parts('ş').split(':')[0]];
  assert.notEqual(plain, wide);
  assert.equal(parts('a'.repeat(160)), `${plain}:1`);
  assert.equal(parts('a'.repeat(161)), `${plain}:2`);
  assert.equal(parts('@£$¥èéùìòÇØøÅåÆæßÉ¤¡ÄÖÑÜ§¿äöñüà'.repeat(3)), `${plain}:1`);
  assert.equal(parts('\u0727').split(':')[0], wide, 'a Syriac letter is not in the short alphabet');
  assert.equal(parts('ş'.repeat(70)), `${wide}:1`);
  assert.equal(parts('ş'.repeat(71)), `${wide}:2`);
  assert.equal(parts('a'.repeat(158) + '€'), `${plain}:1`, 'the euro sign takes two places');
  assert.equal(parts('a'.repeat(159) + '€'), `${plain}:2`);

  const tiers = [
    { id: 'a', minQty: 10, maxQty: 49 },
    { id: 'b', minQty: 50, maxQty: 199 },
    { id: 'c', minQty: 200 },
  ];
  assert.deepEqual(
    [9, 10, 49, 50, 199, 200, 5000, undefined].map(count => findPriceTier(tiers, count)?.id),
    [undefined, 'a', 'a', 'b', 'b', 'c', 'c', undefined],
  );

  const color = { attributeId: 'color', optionIds: ['red', 'blue'] };
  const size = { attributeId: 'size', optionIds: ['s', 'm', 'l'] };
  const all = buildCombinations([color, size]);
  assert.equal(all.length, 6);
  assert.equal(new Set(all.map(item => `${item.color}/${item.size}`)).size, 6);
  assert.equal(countCombinations([color, { attributeId: 'size', optionIds: [] }]), 0);
  assert.equal(countRemoved([color, size], [{ ...color, optionIds: ['red'] }, size]), 3);
  assert.equal(countRemoved([color], [color, size]), 2, 'another attribute replaces every variant');
});

test('a scan is a fast burst that ends with Enter; slow typing never is', () => {
  const feed = (text, gap) => {
    const buffer = createScanBuffer();
    [...text].forEach((key, index) => buffer.feed(key, index * gap));
    return buffer.feed('Enter', text.length * gap);
  };
  assert.equal(feed('8690504012345', 8), '8690504012345');
  assert.equal(feed('8690504012345', 120), null);
  assert.equal(feed('12', 8), null, 'two quick keys are not a code');
});

test('the package opens the six parts and renders them', async t => {
  const h = await mount(
    t,
    `export default function Demo(){const[card,setCard]=useState('a');return <G.GenUXProvider appearance="docs">
      <G.GenUXCheckbox>Box</G.GenUXCheckbox><G.GenUXSwitch aria-label="Switch"/><G.GenUXSelect aria-label="Select" options={[]}/>
      <G.GenUXRadioCards label="Cards" value={card} onChange={setCard} options={[{id:'a',label:'A'},{id:'b',label:'B'}]}/>
      <G.GenUXAccordion items={[{key:'x',label:'Section',children:'Body'}]}/><G.GenUXCard title="Card"/>
      <output>{card+'|'+[G.GenUXEditableGrid,G.GenUXRecordForm,G.GenUXRadio].map(x=>typeof x!=='undefined').join()}</output></G.GenUXProvider>}`,
  );
  for (const query of [
    '.ant-checkbox',
    '.ant-switch',
    '.ant-select',
    '.ant-collapse',
    '.genux-card-native',
  ])
    assert.ok(h.document.querySelector(query), query);
  await h.click(h.document.querySelectorAll('input[type="radio"]')[1]);
  assert.equal(h.out(), 'b|true,true,true');
});

test('a masked value stays out of the page, consent waits for its text and an order runs once', async t => {
  const h = await mount(
    t,
    `export default function Demo(){const[ok,setOk]=useState(false);const[n,setN]=useState(0);const[q,setQ]=useState(4);const done=useRef(()=>{});
    return <G.GenUXProvider appearance="docs"><div id="mask"><G.GenUXMaskedValue hint="Finance only"/></div>
      <G.GenUXReadConsent kind="notice" checked={ok} onChange={setOk} label="Notice" title="Notice text">Short</G.GenUXReadConsent>
      <G.GenUXOrderPanel price="1" quantity={q} min={5} max={10} onQuantityChange={setQ} onAddToCart={()=>{setN(x=>x+1);return new Promise(r=>{done.current=r;});}}/>
      <button onClick={()=>setQ(5)}>five</button><output>{ok+'|'+n}</output></G.GenUXProvider>}`,
  );
  assert.ok(!/\d/.test(h.document.querySelector('#mask').textContent));
  const box = h.document.querySelector('input[type="checkbox"]');
  await h.click(box);
  assert.equal(h.out(), 'false|0', 'the box only opens the text');
  await h.act(() => new Promise(resolve => setTimeout(resolve, 400)));
  const confirm = h.button('I have read this');
  assert.ok(confirm && !confirm.disabled, 'a text that fits is never locked');
  await h.click(confirm);
  assert.equal(h.out(), 'true|0');
  await h.click(box);
  assert.equal(h.out(), 'false|0', 'taking the tick away needs no window');

  const add = h.button('Add to cart');
  assert.ok(add.disabled);
  assert.match(h.document.querySelector('.genux-order-quantity').textContent, /at least 5/);
  await h.click(h.button('five'));
  await h.act(async () => {
    add.click();
    add.click();
  });
  assert.equal(h.out(), 'false|1');
});

test('cart choices, a failed question and an import keep the state of the person', async t => {
  const h = await mount(
    t,
    `const line=(id,more)=>({id,title:id,unitPrice:1,total:1,currency:'USD',quantity:1,...more});
    export default function Demo(){const[lines,setLines]=useState([line('One'),line('Two'),line('Gone',{unavailable:true})]);const[sel,setSel]=useState(['Other','One']);
    const[cols,setCols]=useState([{id:'a',label:'a',target:null}]);
    return <G.GenUXProvider appearance="docs"><G.GenUXCartGroup seller={{id:'s',name:'Shop'}} lines={lines} selected={sel} onSelectionChange={setSel} onQuantityChange={()=>{}} onRemove={id=>setLines(lines.filter(l=>l.id!==id))}/>
      <G.GenUXQuestionList canAsk questions={[]} onAsk={()=>Promise.reject(new Error('no'))}/>
      <G.GenUXCsvImport job={{id:'j',columns:cols,rows:[{line:2,cells:['x']}],total:1,problems:[]}} targetFields={[{value:'code',label:'Code',required:true}]} onPickFile={()=>{}} onApply={()=>{}} onRetry={()=>{}} onMapColumn={()=>{}}/>
      <button onClick={()=>setCols([{id:'a',label:'a',target:'code'}])}>map</button><button onClick={()=>setCols(['a','b'].map(id=>({id,label:id,target:'code'})))}>twice</button><output>{sel.join()}</output></G.GenUXProvider>}`,
  );
  const all = h.document.querySelector('.genux-card-header-slot input, .genux-cart-group input');
  assert.ok(all.closest('.ant-checkbox').classList.contains('ant-checkbox-indeterminate'));
  await h.click(all);
  assert.deepEqual(
    h.out().split(',').sort(),
    ['One', 'Other', 'Two'],
    'no unavailable line, no lost group',
  );
  await h.click(h.button('Remove One from the cart'));
  assert.equal(h.document.activeElement, h.button('Remove Two from the cart'));

  const area = h.document.querySelector('.genux-questions textarea');
  await h.type(area, 'Does it fit a small bag?');
  await h.click(h.button('Send the question'));
  assert.equal(area.value, 'Does it fit a small bag?');
  assert.match(h.document.querySelector('.genux-questions [role="alert"]').textContent, /not sent/);

  assert.ok(h.button('Preview').disabled, 'a required field stops the preview');
  assert.equal(h.button('Import the lines'), undefined);
  await h.click(h.button('twice'));
  assert.ok(h.button('Preview').disabled, 'one field cannot take two columns');
  assert.match(
    h.document.querySelector('.genux-import').textContent,
    /Matched more than once: Code/,
  );
  await h.click(h.button('map'));
  await h.click(h.button('Preview'));
  assert.ok(h.button('Import the lines'));
});

test('search, filters, categories and the scan area answer the keyboard', async t => {
  const h = await mount(
    t,
    `const tree=[{id:'a',label:'A',children:[{id:'b',label:'B',children:[{id:'c',label:'C'}]}]}];
    export default function Demo(){const[log,setLog]=useState([]);const add=x=>setLog(l=>[...l,x]);const[find,setFind]=useState(false);const[busy,setBusy]=useState(true);const[drill,setDrill]=useState(false);const[f,setF]=useState({});const area=useRef(null);const[note,setNote]=useState('');
    return <G.GenUXProvider appearance="docs"><button onClick={()=>setFind(true)}>find</button><button onClick={()=>setBusy(false)}>loaded</button><button onClick={()=>setDrill(true)}>drill</button>
      <G.GenUXCommandSearch loading={busy} open={find} onOpenChange={setFind} query="" onQueryChange={()=>{}} onSelect={add} results={[{id:'1',group:'X',label:'One'},{id:'2',group:'Y',label:'Two'},{id:'3',group:'X',label:'Three'}]}/>
      <G.GenUXDrillMenu open={drill} onOpenChange={setDrill} title="Root" items={tree} onSelect={add}/>
      <G.GenUXFilterPanel sections={[{id:'p',label:'Price',kind:'range',min:0,max:100},{id:'c',label:'Color',kind:'checks',options:[{id:'red',label:'Red'}]}]} value={f} onChange={setF} onClear={()=>setF({})}/>
      <div ref={area}><G.GenUXScanInput scopeRef={area} onScan={add}/><input id="note" value={note} onChange={e=>setNote(e.target.value)}/></div>
      <output>{log.join()+'|'+JSON.stringify(f)}</output></G.GenUXProvider>}`,
  );
  const press = (node, key, time) =>
    h.act(async () => {
      const event = new h.window.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
      if (time !== undefined) Object.defineProperty(event, 'timeStamp', { value: time });
      node.dispatchEvent(event);
    });
  const settle = () => h.act(() => new Promise(resolve => setTimeout(resolve, 400)));

  await h.click(h.button('find'));
  await settle();
  const field = h.document.querySelector('[role="combobox"][aria-autocomplete="list"]');
  await h.click(h.document.querySelector('.genux-command-option'));
  assert.equal(h.out(), '|{}', 'an older result cannot be chosen while the search runs');
  await h.click(h.button('loaded'));
  await press(field, 'ArrowDown');
  await press(field, 'Enter');
  assert.equal(h.out(), '3|{}', 'the arrows follow the visible group order');

  await h.click(h.button('drill'));
  await settle();
  const row = name =>
    [...h.document.querySelectorAll('.genux-drill-menu [role="menuitem"]')].find(
      node => node.textContent.trim() === name,
    );
  await h.click(row('A'));
  assert.equal(h.document.activeElement.textContent, 'A', 'the new heading takes the focus');
  await h.click(row('B'));
  await h.click(h.button('Back to A'));
  await h.click(row('All A'));
  assert.equal(h.out(), '3,a|{}');

  const [low, high] = h.document.querySelectorAll('.genux-filter-range input');
  await h.type(low, '80');
  await h.type(high, '20');
  assert.match(h.document.querySelector('.genux-filter-problem').textContent, /above/);
  assert.equal(h.out(), '3,a|{"p":{"min":80}}', 'a wrong range is not reported');

  const note = h.document.querySelector('#note');
  await h.type(note, 'abc');
  const keys = async (gap, start) => {
    for (const [index, key] of [...'86905'].entries()) {
      await press(note, key, start + index * gap);
      await h.type(note, note.value + key);
    }
    await press(note, 'Enter', start + 5 * gap);
  };
  await keys(150, 1000);
  assert.equal(note.value, 'abc86905', 'slow typing stays in its field');
  assert.match(h.out(), /^3,a\|/);
  await keys(8, 5000);
  assert.equal(note.value, 'abc86905', 'a scan leaves no trace in another field');
  assert.match(h.out(), /^3,a,86905\|/);
});

test('an SLA tells on time, soon, overdue and unknown apart', () => {
  const now = new Date('2027-03-10T09:00:00Z');
  const at = time => readSla({ responseBy: time && `2027-03-${time}:00Z` }, now)?.state;
  assert.deepEqual(['12T09:00', '10T09:20', '10T08:00', ''].map(at), [
    'on-time',
    'due-soon',
    'overdue',
    undefined,
  ]);
  const answered = { responseBy: '2027-03-10T08:00:00Z', respondedOn: '2027-03-10T07:00:00Z' };
  assert.equal(
    readSla({ ...answered, resolutionBy: '2027-03-12T09:00:00Z' }, now).target,
    'resolution',
  );
});
