// Ant Design X 2.9.0 declarations reach two packages that ship without types here. Only the names
// those declarations use are described; no source file imports either package.
declare module 'react-syntax-highlighter' {
  import type { ComponentType, CSSProperties, HTMLAttributes, ReactNode } from 'react';
  export interface SyntaxHighlighterProps extends HTMLAttributes<HTMLElement> {
    language?: string;
    style?: Record<string, CSSProperties>;
    children: string | string[];
    PreTag?: string | ComponentType<{ children?: ReactNode }>;
  }
}
declare module 'type-fest' {
  export type SetRequired<Base, Keys extends keyof Base> = Omit<Base, Keys> &
    Required<Pick<Base, Keys>>;
  export type SetOptional<Base, Keys extends keyof Base> = Omit<Base, Keys> &
    Partial<Pick<Base, Keys>>;
}
