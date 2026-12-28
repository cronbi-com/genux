import { useId, useRef, useState } from 'react';
import GenUXAccordion from './GenUXAccordion';
import GenUXButton from './GenUXButton';
import { GenUXAlert } from './GenUXFeedback';
import GenUXInput from './GenUXInput';
import GenUXPill from './GenUXPill';
import GenUXSkeleton from './GenUXSkeleton';
import { formatWhen } from '../data/commerce-format';
import { useI18n } from './useI18n';

export type GenUXAnswer = Readonly<{
  id: string;
  text: string;
  author: string;
  /** Marks the answer of the seller. */
  fromSeller?: boolean;
  answeredAt?: string;
}>;
export type GenUXQuestion = Readonly<{
  id: string;
  text: string;
  askedAt: string;
  author?: string;
  answers: readonly GenUXAnswer[];
}>;
export type GenUXQuestionListProps = {
  questions: readonly GenUXQuestion[];
  /** Whether this reader may ask; otherwise the sign-in button takes the place of the form. */
  canAsk: boolean;
  loading?: boolean;
  submitting?: boolean;
  /** Why the last question was not sent. The typed text stays. */
  error?: string;
  /** Resolve after the question is saved; reject to keep the text. */
  onAsk: (text: string) => Promise<void>;
  onSignIn?: () => void;
};

export const questionMinLength = 10;

/** Buyer questions with the answers of the seller, and a form for a new one. */
export default function GenUXQuestionList({
  questions,
  canAsk,
  loading = false,
  submitting = false,
  error,
  onAsk,
  onSignIn,
}: GenUXQuestionListProps) {
  const { t, locale } = useI18n();
  const id = useId();
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<'sent' | 'failed' | 'short'>();
  const running = useRef(false);
  const busy = submitting || sending;
  const date = (value: string | undefined) =>
    formatWhen(value, locale, { dateStyle: 'medium', timeZone: 'UTC' });
  const ask = async () => {
    const question = text.trim();
    if (running.current || busy) return;
    if (question.length < questionMinLength) return setResult('short');
    running.current = true;
    setSending(true);
    setResult(undefined);
    try {
      await onAsk(question);
      setText('');
      setResult('sent');
    } catch {
      setResult('failed');
    } finally {
      running.current = false;
      setSending(false);
    }
  };
  const problem = error ?? (result === 'failed' ? t('Your question was not sent.') : undefined);
  return (
    <section className="genux-questions" aria-label={t('Questions and answers')}>
      {loading ? (
        <div role="status" aria-label={t('Loading questions')}>
          <GenUXSkeleton paragraph={{ rows: 3 }} />
        </div>
      ) : questions.length === 0 ? (
        <p>{t('No one has asked about this product yet.')}</p>
      ) : (
        <GenUXAccordion
          items={questions.map(question => ({
            key: question.id,
            label: (
              <span className="genux-question">
                <span>{question.text}</span>
                <span className="genux-question-meta">
                  {[
                    question.author,
                    date(question.askedAt),
                    question.answers.length
                      ? t('Answers: {count}', { count: question.answers.length })
                      : t('No answer yet'),
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </span>
              </span>
            ),
            children: question.answers.length ? (
              <ul role="list">
                {question.answers.map(answer => (
                  <li key={answer.id}>
                    <span className="genux-question-by">
                      <strong>{answer.author}</strong>
                      {answer.fromSeller && <GenUXPill>{t('Seller')}</GenUXPill>}
                      <span className="genux-question-meta">{date(answer.answeredAt)}</span>
                    </span>
                    <p>{answer.text}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p>{t('The seller has not answered yet.')}</p>
            ),
          }))}
        />
      )}
      {canAsk ? (
        <form
          noValidate
          aria-busy={busy}
          onSubmit={event => {
            event.preventDefault();
            void ask();
          }}
        >
          <label htmlFor={`${id}-text`}>{t('Your question')}</label>
          <GenUXInput.TextArea
            id={`${id}-text`}
            rows={3}
            maxLength={1000}
            value={text}
            disabled={busy}
            status={result === 'short' ? 'error' : undefined}
            aria-invalid={result === 'short'}
            aria-describedby={`${id}-help`}
            onChange={event => {
              setText(event.target.value);
              setResult(undefined);
            }}
          />
          <p id={`${id}-help`} data-problem={result === 'short' || undefined}>
            {t('Write at least {count} characters.', { count: questionMinLength })}
          </p>
          {problem && <GenUXAlert status="error" title={problem} />}
          <GenUXButton
            htmlType="submit"
            text={t('Send the question')}
            state={busy ? 'loading' : undefined}
          />
          <p role="status">{result === 'sent' && !error ? t('Your question was sent.') : ''}</p>
        </form>
      ) : (
        onSignIn && (
          <GenUXButton
            fill="outline"
            text={t('Sign in to ask a question')}
            onClick={() => onSignIn()}
          />
        )
      )}
    </section>
  );
}
