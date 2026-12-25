// Optional GenUX entry; the only entry that may reach Ant Design X surfaces. Base controls never
// import it. Everything here re-exports canonical docs/src sources; nothing is copied.
export * from '../../../docs/src/genux/runtime';
export {
  GENUX_CARD_CATALOG_ID,
  GENUX_PUBLIC_CATALOG_ID,
  GENUX_COMPONENT_NAMES,
  GENUX_NATIVE_COMPONENT_NAMES,
} from '../../../docs/src/genux/contracts';
export type {
  GenUXAction,
  GenUXBatch,
  GenUXComponent,
  GenUXComponentName,
  GenUXEvent,
  GenUXNativeComponentName,
  GenUXResult,
  GenUXRunStatus,
  GenUXRuntime,
  GenUXSnapshot,
  GenUXSurfaceModel,
  JsonValue,
  TaskBlockData,
} from '../../../docs/src/genux/contracts';
export {
  default as GenUXSurface,
  genuxComponentNames,
} from '../../../docs/src/react/genux/GenUXSurface';
export * from '../../../docs/src/react/GenUXBubble';
export { default as GenUXBubble } from '../../../docs/src/react/GenUXBubble';
export * from '../../../docs/src/react/GenUXSources';
export { default as GenUXSources } from '../../../docs/src/react/GenUXSources';
export * from '../../../docs/src/react/GenUXThoughtChain';
export { default as GenUXThoughtChain } from '../../../docs/src/react/GenUXThoughtChain';

// Conversation parts on Ant Design X; GenUXXProvider shares the theme and the language.
export * from '../../../docs/src/react/GenUXXProvider';
export { default as GenUXXProvider } from '../../../docs/src/react/GenUXXProvider';
export * from '../../../docs/src/react/GenUXWelcome';
export { default as GenUXWelcome } from '../../../docs/src/react/GenUXWelcome';
export * from '../../../docs/src/react/GenUXPrompts';
export { default as GenUXPrompts } from '../../../docs/src/react/GenUXPrompts';
export * from '../../../docs/src/react/GenUXThink';
export { default as GenUXThink } from '../../../docs/src/react/GenUXThink';
export * from '../../../docs/src/react/GenUXSender';
export { default as GenUXSender } from '../../../docs/src/react/GenUXSender';
export * from '../../../docs/src/react/GenUXSuggestion';
export { default as GenUXSuggestion } from '../../../docs/src/react/GenUXSuggestion';
export * from '../../../docs/src/react/GenUXFolder';
export { default as GenUXFolder } from '../../../docs/src/react/GenUXFolder';
export * from '../../../docs/src/react/GenUXSystemNotification';
export { default as GenUXSystemNotification } from '../../../docs/src/react/GenUXSystemNotification';
export * from '../../../docs/src/react/GenUXFileCard';
export { default as GenUXFileCard } from '../../../docs/src/react/GenUXFileCard';
export * from '../../../docs/src/react/GenUXActions';
export { default as GenUXActions } from '../../../docs/src/react/GenUXActions';
export * from '../../../docs/src/react/GenUXAttachments';
export { default as GenUXAttachments } from '../../../docs/src/react/GenUXAttachments';
export * from '../../../docs/src/react/GenUXCodeHighlighter';
export { default as GenUXCodeHighlighter } from '../../../docs/src/react/GenUXCodeHighlighter';
export * from '../../../docs/src/react/GenUXConversations';
export { default as GenUXConversations } from '../../../docs/src/react/GenUXConversations';
