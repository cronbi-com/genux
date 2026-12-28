import type { ComponentDoc } from './catalog';
export const questionListComponent: ComponentDoc = {
  slug: 'question-list',
  title: 'Question list',
  summary: 'Buyers ask about a product and the seller answers.',
  antdComponent: 'Composition: Collapse, Input and Tag',
  category: 'Content',
  sourceUrl: 'https://ant.design/components/collapse/',
  whenToUse: [
    'Show it on a product page below the description.',
    'Reject the promise of onAsk when saving fails, so the text stays.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Ask and answer',
      description: 'The first try fails and keeps the text; the second one is saved.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXQuestionList from '../src/react/GenUXQuestionList';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-question-list.css';

const wait = () => new Promise<void>(done => setTimeout(done, 700));
export default function Example() {
  const { t } = useI18n();
  const [tries, setTries] = useState(0);
  const ask = async () => {
    await wait();
    setTries(count => count + 1);
    if (tries === 0) throw new Error('offline');
  };
  return (
    <GenUXProvider appearance="docs">
      <GenUXQuestionList
        canAsk
        onAsk={ask}
        questions={[
          {
            id: 'a',
            text: t('Does the lid close tightly in a bag?'),
            askedAt: '2027-02-20',
            author: 'M. K.',
            answers: [
              {
                id: 'a1',
                author: t('Example store'),
                fromSeller: true,
                text: t('Yes, the lid has a silicone ring and does not leak.'),
                answeredAt: '2027-02-21',
              },
            ],
          },
          { id: 'b', text: t('Is it dishwasher safe?'), askedAt: '2027-03-01', answers: [] },
        ]}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'guest',
      title: 'Guest and no question',
      description: 'A guest sees a sign-in button instead of the form.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXQuestionList from '../src/react/GenUXQuestionList';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-question-list.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXQuestionList canAsk={false} questions={[]} onAsk={async () => {}} onSignIn={() => {}} />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'questions',
      type: 'GenUXQuestion[]',
      defaultValue: 'Required',
      description: 'Questions with their answers.',
    },
    {
      property: 'canAsk',
      type: 'boolean',
      defaultValue: 'Required',
      description: 'Whether this reader may ask.',
    },
    {
      property: 'loading',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Shows placeholders instead of the list.',
    },
    {
      property: 'submitting',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Locks the form from outside.',
    },
    {
      property: 'error',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Why the last question was not sent.',
    },
    {
      property: 'onAsk',
      type: '(text: string) => Promise<void>',
      defaultValue: 'Required',
      description: 'Saves the question. A rejected promise keeps the text.',
    },
    {
      property: 'onSignIn',
      type: '() => void',
      defaultValue: 'undefined',
      description: 'Shows the sign-in button to a guest.',
    },
  ],
  accessibility: [
    'The result of sending is announced, and the answer of the seller carries a written label.',
  ],
  notes: [
    'The form uses a text area and a button. The record form shows its own draft and cancel actions, which do not suit one question.',
  ],
};
