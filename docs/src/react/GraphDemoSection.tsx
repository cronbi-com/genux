import type { ReactNode } from 'react';
import GenUXProvider from './GenUXProvider';

/** One titled example of a diagram page. */
export function GraphSection({
  id,
  eyebrow,
  title,
  text,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <section
      id={`${id}-section`}
      className="genux-graph-demo-section"
      aria-labelledby={`${id}-title`}
    >
      <header>
        <p className="eyebrow">{eyebrow}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{text}</p>
      </header>
      {children}
    </section>
  );
}

/** The provider and the column shared by the diagram pages. */
export function GraphPage({
  documentation = false,
  children,
}: {
  documentation?: boolean;
  children: ReactNode;
}) {
  return (
    <GenUXProvider appearance={documentation ? 'docs' : 'approved'}>
      <div className="genux-graph-demo">{children}</div>
    </GenUXProvider>
  );
}
