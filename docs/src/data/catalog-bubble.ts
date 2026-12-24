import type { ComponentDoc } from './catalog';
export const bubbleComponent: ComponentDoc = {
  slug: 'bubble',
  title: 'Bubble',
  summary: 'Show who said what, follow a reply as it arrives and inspect the records behind it.',
  antdComponent: 'Ant Design X · Bubble',
  category: 'AI interfaces',
  sourceUrl: 'https://x.ant.design/components/bubble/',
  whenToUse: [
    'Use a single bubble for a reply or a list for a conversation.',
    'Place references and visible task updates below the message they support.',
  ],
  examples: [
    {
      id: 'conversation',
      title: 'Order conversation',
      description: 'Add a follow-up without replacing the previous messages.',
      code: `import GenUXBubble from '../src/react/GenUXBubble';
import '../src/styles/genux-conversation.css';

export default function Example() {
  // Render within GenUXProvider and XProvider.
  return (
    <GenUXBubble.List
      label="Order conversation"
      items={[
        { key: 'question', speaker: 'user', text: 'Is my order ready?' },
        { key: 'answer', speaker: 'assistant', text: 'Your parcel is ready.' },
      ]}
    />
  );
}`,
    },
    {
      id: 'stream',
      title: 'Stream a reply',
      description: 'Pause, resume or finish the recorded reply.',
      code: `import GenUXBubble from '../src/react/GenUXBubble';
import '../src/styles/genux-conversation.css';

export default function Example({
  text,
  complete,
}: {
  text: string;
  complete: boolean;
}) {
  // Supply the accumulated text as each chunk arrives.
  return <GenUXBubble speaker="assistant" text={text} streaming={!complete} />;
}`,
    },
    {
      id: 'review',
      title: 'Reply with supporting records',
      description: 'Open the records and the pickup check independently.',
      code: `import GenUXSources from '../src/react/GenUXSources';
import GenUXThoughtChain from '../src/react/GenUXThoughtChain';
import GenUXBubble from '../src/react/GenUXBubble';
import '../src/styles/genux-conversation.css';

export default function Example() {
  // Render within GenUXProvider and XProvider.
  return (
    <GenUXBubble
      speaker="assistant"
      text="Your parcel is ready."
      footer={
        <>
          <GenUXSources items={[{ key: 'order', title: 'Order GX-284' }]} />
          <GenUXThoughtChain
            label="Order checks"
            items={[
              {
                key: 'pickup',
                title: 'Check pickup point',
                status: 'success',
                detail: 'Moda branch',
              },
            ]}
          />
        </>
      }
    />
  );
}`,
    },
  ],
  api: [
    {
      property: 'speaker',
      type: "'user' | 'assistant'",
      defaultValue: 'Required',
      description: 'Sets the speaker label and message alignment.',
    },
    {
      property: 'name',
      type: 'string',
      defaultValue: 'Localized speaker',
      description: 'Optional visible name for the speaker.',
    },
    {
      property: 'text',
      type: 'string',
      defaultValue: 'Required',
      description:
        'Plain text, including line breaks. The host supplies the partial or final text.',
    },
    {
      property: 'streaming',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Mark a message as incomplete until the final update.',
    },
    {
      property: 'footer',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Add sources or actions below a message.',
    },
    {
      property: 'List.items / List.label',
      type: 'readonly GenUXMessage[] / string',
      defaultValue: 'Required',
      description: 'Give each message a stable key and name the conversation.',
    },
    {
      property: 'List.autoScroll',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Follow new messages when enabled.',
    },
    {
      property: 'List.emptyText',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Message for an empty conversation.',
    },
  ],
  accessibility: [
    'Speaker names stay visible. Reduced motion shows the entire recorded reply at once.',
  ],
  notes: [
    'Import this component from genux/genux with the optional Ant Design X packages. Wrap the conversation once with XProvider inside GenUXProvider.',
    'The sample uses local text and never sends a request to a model.',
  ],
};
