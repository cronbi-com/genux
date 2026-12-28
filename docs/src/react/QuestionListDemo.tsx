import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXQuestionList from './GenUXQuestionList';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';
const wait = () => new Promise<void>(done => setTimeout(done, 700));

function BasicExample() {
  const { t } = useI18n();
  const [tries, setTries] = useState(0);
  const ask = async () => {
    await wait();
    setTries(count => count + 1);
    if (tries === 0) throw new Error('offline');
  };
  return (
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
  );
}

function GuestExample() {
  return (
    <GenUXQuestionList canAsk={false} questions={[]} onAsk={async () => {}} onSignIn={() => {}} />
  );
}

export default function QuestionListDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="question-list-basic" title={t('Ask and answer')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="question-list-guest" title={t('Guest and no question')}>
        <GuestExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
