import assert from 'node:assert/strict';
import test from 'node:test';
import { randomUUID } from 'node:crypto';
import { writeFile, unlink } from 'node:fs/promises';
import { mountPattern } from './harness.mjs';

// One behavior contract for the Ant Design X additions owned here: Sender, Suggestion and Folder,
// plus the browser Notification permission flow. Rendered geometry and paint belong to the browser
// checks, not to jsdom.
async function mount(t, source) {
  const file = `docs/tests/.composer-${randomUUID()}.tsx`;
  await writeFile(
    file,
    `import {useState} from 'react';import GenUXProvider from '../src/react/GenUXProvider';import GenUXXProvider from '../src/react/GenUXXProvider';\n${source}`,
  );
  t.after(() => unlink(file));
  const harness = await mountPattern('default', file);
  t.after(async () => {
    await new Promise(resolve => setTimeout(resolve, 50));
    await harness.dispose();
  });
  const press = (target, key, init = {}) =>
    harness.act(async () =>
      target.dispatchEvent(
        new harness.window.KeyboardEvent('keydown', {
          key,
          code: key,
          bubbles: true,
          cancelable: true,
          ...init,
        }),
      ),
    );
  return Object.assign(harness, { press });
}
const text = node => node?.textContent.trim();

test('Sender names its field, refuses an empty message and keeps the draft while sending', async t => {
  const h = await mount(
    t,
    `import GenUXSender from '../src/react/GenUXSender';
    export default function Demo(){const[draft,setDraft]=useState('   ');const[sent,setSent]=useState([]);const[sending,setSending]=useState(false);
    return <GenUXProvider appearance="docs"><GenUXXProvider>
      <GenUXSender label="Message" value={draft} onChange={setDraft} sending={sending}
        onSubmit={m=>{setSent(list=>[...list,m]);setSending(true);}} onCancel={()=>setSending(false)}/>
      <output>{sent.join('|')+'#'+draft+'#'+String(sending)}</output>
    </GenUXXProvider></GenUXProvider>}`,
  );
  const output = () => text(h.document.querySelector('output'));
  const label = [...h.document.querySelectorAll('label')].find(node => text(node) === 'Message');
  const field = h.document.getElementById(label.getAttribute('for'));
  assert.equal(field.tagName, 'TEXTAREA');
  assert.equal(field.getAttribute('aria-label'), 'Message', 'the text area carries the name');

  const status = () =>
    text(h.document.getElementById(field.getAttribute('aria-describedby').split(' ').at(-1) ?? ''));
  assert.match(status(), /An empty message is never sent/);

  // Whitespace alone is not a message, whichever way submission is attempted.
  await h.press(field, 'Enter');
  assert.equal(output(), '#   #false', 'a whitespace draft never submits');

  await h.type(field, 'Needs a decision  ');
  assert.match(status(), /Press Enter to send/, 'the send rule is stated in text');
  await h.press(field, 'Enter');
  const [sent, draft, sending] = output().split('#');
  assert.equal(sent, 'Needs a decision', 'the message arrives trimmed');
  assert.equal(draft, 'Needs a decision  ', 'the component never clears the draft');
  assert.equal(sending, 'true');
  assert.match(status(), /You can cancel without losing your text/);
});

test('Suggestion opens on its trigger, leaves the draft alone and reports only a chosen command', async t => {
  const h = await mount(
    t,
    `import GenUXSuggestion from '../src/react/GenUXSuggestion';
    const commands=[{value:'summarize',label:'Summarize the record',detail:'Three sentences at most'},{value:'translate',label:'Translate to Turkish'}];
    export default function Demo(){const[draft,setDraft]=useState('');const[chosen,setChosen]=useState('');
    return <GenUXProvider appearance="docs"><GenUXXProvider>
      <GenUXSuggestion label="Message" value={draft} onChange={setDraft} onSubmit={()=>{}}
        items={commands} onCommand={item=>setChosen(item.value)}/>
      <output>{draft+'#'+chosen}</output>
    </GenUXXProvider></GenUXProvider>}`,
  );
  const output = () => text(h.document.querySelector('output'));
  const label = [...h.document.querySelectorAll('label')].find(node => text(node) === 'Message');
  const field = h.document.getElementById(label.getAttribute('for'));
  const help = text(
    h.document.getElementById(field.getAttribute('aria-describedby').split(' ')[0] ?? ''),
  );
  assert.match(help, /Type \/ to see the available commands/, 'the trigger is named in text');

  await h.type(field, '/');
  await h.waitFor(
    () => h.document.querySelectorAll('.ant-cascader-menu-item').length > 0,
    'the command list opens on the trigger',
  );
  assert.equal(output(), '/#', 'opening the list changes neither the draft nor the command');
  const row = name =>
    [...h.document.querySelectorAll('.ant-cascader-menu-item')].find(item =>
      text(item).includes(name),
    );
  await h.click(row('Summarize the record'));
  assert.equal(output().split('#')[1], 'summarize', 'an explicit choice reports the command');
});
