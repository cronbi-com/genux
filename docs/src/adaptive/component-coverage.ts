import type { GenUXComponentName } from '../genux/contracts';

// Code-owned adaptive coverage for every GenUX component and documented catalog slug.
// Pure metadata: no React, DOM, network or browser globals, so SSR imports stay safe.
// The shared contract source is implemented, so entries start implemented-unverified.
// Per-component browser verification is pending; metadata alone never marks one verified.

export const CONTRACT_FAMILIES = [
  'action',
  'field',
  'choice',
  'navigation',
  'feedback',
  'layer',
  'content',
  'data',
  'ai',
] as const;
export type ContractFamily = (typeof CONTRACT_FAMILIES)[number];

/** How a component answers its own container, independent of the viewport. */
export const CONTAINER_BEHAVIORS = [
  // Keeps its intrinsic size inside the surrounding flow.
  'inline-intrinsic',
  // Fills the container inline size.
  'fluid-fill',
  // Wraps between whole items, never inside a word.
  'wrap-flow',
  // Stacks in narrow containers and forms rows when space allows.
  'stack-to-row',
  // Scrolls inside its own container; the page never scrolls horizontally.
  'scroll-region',
  // Layer placement comes from the host presentation context.
  'overlay-adaptive',
  // Sections collapse behind native disclosure controls.
  'disclosure',
  // Panes stack when narrow and split with a keyboard-operable separator when wide.
  'split-panes',
] as const;
export type ContainerBehavior = (typeof CONTAINER_BEHAVIORS)[number];

export const ACTIVATIONS = ['semantic-click', 'native-control', 'delegated', 'none'] as const;
export type Activation = (typeof ACTIVATIONS)[number];

export const CARET_OWNERSHIPS = ['owns-caret', 'delegated', 'none'] as const;
export type CaretOwnership = (typeof CARET_OWNERSHIPS)[number];

export const COMPOSITE_PATTERNS = [
  'none',
  // Native radio group or checkbox group, chosen by the multiple flag.
  'selection-group',
  'radio-group',
  'checkbox-group',
  'combobox',
  'menu',
  'grid',
  'slider',
  'disclosure',
  'carousel',
  'dialog',
  'separator',
] as const;
export type CompositePattern = (typeof COMPOSITE_PATTERNS)[number];

export const EVIDENCE_STATUSES = [
  'implementation-pending',
  'implemented-unverified',
  'verified',
] as const;
export type EvidenceStatus = (typeof EVIDENCE_STATUSES)[number];

export interface InputContract {
  readonly activation: Activation;
  /** A caret owner keeps arrows for editing; arrows never open visual focus. */
  readonly caret: CaretOwnership;
  /** APG pattern that moves focus inside the widget once keyboard mode is on. */
  readonly composite: CompositePattern;
  /** Pointer drag resizes; the same control keeps a keyboard equivalent. */
  readonly pointerResize: boolean;
  /**
   * Tab or Shift+Tab opens visual focus mode on every surface, without a surrounding ring.
   * Directional keys may open it only on an explicitly declared living-room surface.
   */
  readonly visualFocus: 'tab-and-explicit-tv';
  /** Directional focus is opt-in for the explicit living-room surface; web stays Tab-only. */
  readonly spatialNavigation: 'explicit-tv-opt-in';
}

export interface ComponentAdaptiveContract {
  readonly family: ContractFamily;
  readonly containerBehavior: ContainerBehavior;
  readonly inputContract: InputContract;
  /** Repository .ts or .tsx file that owns the shared implementation or contract. */
  readonly sharedOwner: string;
  readonly evidenceStatus: EvidenceStatus;
}

type InputOverrides = Partial<
  Pick<InputContract, 'activation' | 'caret' | 'composite' | 'pointerResize'>
>;

function contract(
  family: ContractFamily,
  containerBehavior: ContainerBehavior,
  sharedOwner: string,
  input: InputOverrides = {},
): ComponentAdaptiveContract {
  const inputContract: InputContract = {
    activation: input.activation ?? 'none',
    caret: input.caret ?? 'none',
    composite: input.composite ?? 'none',
    pointerResize: input.pointerResize ?? false,
    visualFocus: 'tab-and-explicit-tv',
    spatialNavigation: 'explicit-tv-opt-in',
  };
  const result: ComponentAdaptiveContract = {
    family,
    containerBehavior,
    inputContract: Object.freeze(inputContract),
    sharedOwner,
    evidenceStatus: 'implemented-unverified',
  };
  return Object.freeze(result);
}

// Generic components render through the shared surface; native adapters load one file each.
const SURFACE = 'docs/src/react/genux/GenUXSurface.tsx';
const native = (module: string): string => `docs/src/react/genux/native/${module}.tsx`;
// Doc-only slugs have no runtime renderer; this module owns their explicit contract.
const DOC_ONLY = 'docs/src/adaptive/component-coverage.ts';

const componentCoverage = {
  GenUXEntityCard: contract('content', 'stack-to-row', SURFACE, { activation: 'delegated' }),
  GenUXMetricCard: contract('data', 'fluid-fill', SURFACE),
  GenUXPurposeCard: contract('content', 'stack-to-row', SURFACE, { activation: 'delegated' }),
  GenUXTaskSurface: contract('ai', 'stack-to-row', SURFACE, {
    activation: 'delegated',
    caret: 'delegated',
  }),
  GenUXCollection: contract('data', 'scroll-region', SURFACE, { activation: 'delegated' }),
  GenUXChart: contract('data', 'fluid-fill', SURFACE),
  GenUXForm: contract('field', 'stack-to-row', SURFACE, {
    activation: 'delegated',
    caret: 'delegated',
  }),
  GenUXChoice: contract('choice', 'fluid-fill', SURFACE, {
    activation: 'native-control',
    composite: 'combobox',
  }),
  GenUXAction: contract('action', 'inline-intrinsic', SURFACE, { activation: 'semantic-click' }),
  GenUXEmpty: contract('feedback', 'fluid-fill', SURFACE, { activation: 'delegated' }),
  GenUXStack: contract('content', 'stack-to-row', SURFACE),
  GenUXText: contract('content', 'fluid-fill', SURFACE),
  GenUXButton: contract('action', 'inline-intrinsic', native('button'), {
    activation: 'semantic-click',
  }),
  GenUXInput: contract('field', 'fluid-fill', native('input'), {
    activation: 'native-control',
    caret: 'owns-caret',
  }),
  GenUXInputNumber: contract('field', 'fluid-fill', native('input-number'), {
    activation: 'native-control',
    caret: 'owns-caret',
  }),
  GenUXSelect: contract('choice', 'fluid-fill', native('select'), {
    activation: 'native-control',
    composite: 'combobox',
  }),
  GenUXRadio: contract('choice', 'wrap-flow', native('radio'), {
    activation: 'native-control',
    composite: 'radio-group',
  }),
  GenUXCheckbox: contract('choice', 'inline-intrinsic', native('checkbox'), {
    activation: 'native-control',
  }),
  GenUXSwitch: contract('choice', 'inline-intrinsic', native('switch'), {
    activation: 'native-control',
  }),
  GenUXSlider: contract('field', 'fluid-fill', native('slider'), {
    activation: 'native-control',
    composite: 'slider',
  }),
  GenUXCascader: contract('choice', 'fluid-fill', native('cascader'), {
    activation: 'native-control',
    composite: 'combobox',
  }),
  GenUXDateTimePicker: contract('field', 'fluid-fill', native('date-time'), {
    activation: 'native-control',
    caret: 'owns-caret',
    composite: 'combobox',
  }),
  GenUXPagination: contract('navigation', 'wrap-flow', native('pagination'), {
    activation: 'semantic-click',
  }),
  GenUXSteps: contract('navigation', 'stack-to-row', native('steps'), {
    activation: 'semantic-click',
  }),
  GenUXBreadcrumb: contract('navigation', 'wrap-flow', native('breadcrumb'), {
    activation: 'semantic-click',
  }),
  GenUXAccordion: contract('content', 'disclosure', native('accordion'), {
    activation: 'semantic-click',
    composite: 'disclosure',
  }),
  GenUXPill: contract('choice', 'wrap-flow', native('pill'), { activation: 'semantic-click' }),
  GenUXAvatar: contract('content', 'inline-intrinsic', native('avatar')),
  GenUXAvatarGroup: contract('content', 'wrap-flow', native('avatar-group')),
  GenUXMediaFrame: contract('content', 'fluid-fill', native('media-frame')),
  GenUXScreenshot: contract('content', 'fluid-fill', native('screenshot')),
  GenUXIconList: contract('content', 'wrap-flow', native('icon-list')),
  GenUXQuote: contract('content', 'fluid-fill', native('quote')),
  GenUXCarousel: contract('content', 'scroll-region', native('carousel'), {
    activation: 'semantic-click',
    composite: 'carousel',
  }),
  GenUXRichMenu: contract('navigation', 'stack-to-row', native('rich-menu'), {
    activation: 'semantic-click',
    composite: 'menu',
  }),
  GenUXUpload: contract('field', 'fluid-fill', native('upload'), { activation: 'native-control' }),
  GenUXDrawer: contract('layer', 'overlay-adaptive', native('drawer'), {
    activation: 'semantic-click',
    composite: 'dialog',
  }),
  GenUXToast: contract('feedback', 'overlay-adaptive', native('toast')),
  GenUXAlert: contract('feedback', 'fluid-fill', native('alert'), { activation: 'semantic-click' }),
  GenUXNotification: contract('feedback', 'overlay-adaptive', native('notification'), {
    activation: 'semantic-click',
  }),
  GenUXModal: contract('layer', 'overlay-adaptive', native('modal'), {
    activation: 'semantic-click',
    composite: 'dialog',
  }),
  GenUXPopconfirm: contract('layer', 'overlay-adaptive', native('popconfirm'), {
    activation: 'semantic-click',
    composite: 'dialog',
  }),
  GenUXSplitter: contract('content', 'split-panes', native('splitter'), {
    composite: 'separator',
    pointerResize: true,
  }),
  GenUXAutoComplete: contract('field', 'fluid-fill', native('auto-complete'), {
    activation: 'native-control',
    caret: 'owns-caret',
    composite: 'combobox',
  }),
  GenUXDropdown: contract('navigation', 'inline-intrinsic', native('dropdown'), {
    activation: 'semantic-click',
    composite: 'menu',
  }),
  GenUXSegmented: contract('choice', 'scroll-region', native('segmented'), {
    activation: 'native-control',
    composite: 'radio-group',
  }),
  GenUXRecordCollection: contract('data', 'scroll-region', native('record-collection'), {
    activation: 'delegated',
  }),
  GenUXRecordDisplay: contract('data', 'stack-to-row', native('record-display')),
  GenUXRecordForm: contract('field', 'stack-to-row', native('record-form'), {
    activation: 'delegated',
    caret: 'delegated',
  }),
  GenUXEditableGrid: contract('data', 'scroll-region', native('editable-grid'), {
    activation: 'delegated',
    caret: 'delegated',
    composite: 'grid',
  }),
  GenUXRepeatingRecords: contract('data', 'stack-to-row', native('repeating-records'), {
    activation: 'delegated',
    caret: 'delegated',
  }),
  GenUXConnectedWorkspace: contract('data', 'split-panes', native('connected-workspace'), {
    activation: 'delegated',
    caret: 'delegated',
  }),
  GenUXEmptyState: contract('feedback', 'fluid-fill', native('empty-state'), {
    activation: 'delegated',
  }),
  GenUXSeriesChart: contract('data', 'fluid-fill', native('series-chart')),
  GenUXPasswordInput: contract('field', 'fluid-fill', native('password-input'), {
    activation: 'native-control',
    caret: 'owns-caret',
  }),
  GenUXTextArea: contract('field', 'fluid-fill', native('text-area'), {
    activation: 'native-control',
    caret: 'owns-caret',
  }),
  GenUXSearchInput: contract('field', 'fluid-fill', native('search-input'), {
    activation: 'native-control',
    caret: 'owns-caret',
  }),
  GenUXDateTimeMultiple: contract('field', 'fluid-fill', native('date-multiple'), {
    activation: 'native-control',
    caret: 'owns-caret',
    composite: 'combobox',
  }),
  GenUXRadioCards: contract('choice', 'stack-to-row', native('radio-cards'), {
    activation: 'native-control',
    composite: 'radio-group',
  }),
  GenUXCheckboxCards: contract('choice', 'stack-to-row', native('checkbox-cards'), {
    activation: 'native-control',
    composite: 'checkbox-group',
  }),
  GenUXSwitchCards: contract('choice', 'stack-to-row', native('switch-cards'), {
    activation: 'native-control',
  }),
} satisfies Record<GenUXComponentName, ComponentAdaptiveContract>;

export const ADAPTIVE_COMPONENT_COVERAGE: Readonly<
  Record<GenUXComponentName, ComponentAdaptiveContract>
> = Object.freeze(componentCoverage);

export type DocSlugCoverage =
  | { readonly kind: 'genux'; readonly component: GenUXComponentName }
  | { readonly kind: 'doc-only'; readonly contract: ComponentAdaptiveContract };

const genux = (component: GenUXComponentName): DocSlugCoverage =>
  Object.freeze({ kind: 'genux', component });
const docOnly = (value: ComponentAdaptiveContract): DocSlugCoverage =>
  Object.freeze({ kind: 'doc-only', contract: value });

// Documented catalog slugs. A slug maps to its runtime component when its page documents one
// component; doc-only entries document composites without a single runtime component and
// still carry an explicit contract. Every public catalog slug must appear here; the
// assertion below fails closed on missing, extra or duplicated slugs.
const docSlugCoverage = {
  button: genux('GenUXButton'),
  input: genux('GenUXInput'),
  autocomplete: genux('GenUXAutoComplete'),
  cascader: genux('GenUXCascader'),
  select: genux('GenUXSelect'),
  checkbox: genux('GenUXCheckbox'),
  radio: genux('GenUXRadio'),
  switch: genux('GenUXSwitch'),
  slider: genux('GenUXSlider'),
  accordion: genux('GenUXAccordion'),
  form: genux('GenUXForm'),
  drawer: genux('GenUXDrawer'),
  pill: genux('GenUXPill'),
  dropdown: genux('GenUXDropdown'),
  pagination: genux('GenUXPagination'),
  steps: genux('GenUXSteps'),
  breadcrumb: genux('GenUXBreadcrumb'),
  splitter: genux('GenUXSplitter'),
  card: docOnly(contract('content', 'stack-to-row', DOC_ONLY, { activation: 'delegated' })),
  'data-table': genux('GenUXEditableGrid'),
  'collection-views': genux('GenUXRecordCollection'),
  'record-details': genux('GenUXRecordDisplay'),
  'record-forms': genux('GenUXRecordForm'),
  'record-workspace': genux('GenUXConnectedWorkspace'),
  toast: genux('GenUXToast'),
  alert: genux('GenUXAlert'),
  notification: genux('GenUXNotification'),
  modal: genux('GenUXModal'),
  popconfirm: genux('GenUXPopconfirm'),
  'date-time': genux('GenUXDateTimePicker'),
  'empty-state': genux('GenUXEmptyState'),
  avatar: genux('GenUXAvatar'),
  media: genux('GenUXMediaFrame'),
  bubble: docOnly(contract('ai', 'fluid-fill', DOC_ONLY, { activation: 'delegated' })),
  sources: docOnly(
    contract('ai', 'disclosure', DOC_ONLY, { activation: 'delegated', composite: 'disclosure' }),
  ),
  'thought-chain': docOnly(
    contract('ai', 'disclosure', DOC_ONLY, { activation: 'delegated', composite: 'disclosure' }),
  ),
  timeline: docOnly(contract('data', 'stack-to-row', DOC_ONLY)),
  calendar: docOnly(
    contract('data', 'fluid-fill', DOC_ONLY, { activation: 'delegated', composite: 'grid' }),
  ),
  masonry: docOnly(contract('content', 'wrap-flow', DOC_ONLY, { activation: 'delegated' })),
  'qr-code': docOnly(contract('data', 'fluid-fill', DOC_ONLY, { activation: 'delegated' })),
  descriptions: docOnly(contract('data', 'stack-to-row', DOC_ONLY, { activation: 'delegated' })),
  statistic: docOnly(contract('data', 'fluid-fill', DOC_ONLY)),
  image: docOnly(contract('content', 'wrap-flow', DOC_ONLY, { activation: 'delegated' })),
  typography: docOnly(contract('content', 'fluid-fill', DOC_ONLY, { activation: 'delegated' })),
  'content-patterns': docOnly(contract('content', 'stack-to-row', DOC_ONLY)),
  carousel: genux('GenUXCarousel'),
  upload: genux('GenUXUpload'),
  'rich-menu': genux('GenUXRichMenu'),
  line: docOnly(
    contract('data', 'scroll-region', DOC_ONLY, {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  area: docOnly(
    contract('data', 'scroll-region', DOC_ONLY, {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  bar: docOnly(contract('data', 'scroll-region', DOC_ONLY, { activation: 'none' })),
  'dual-axes': docOnly(
    contract('data', 'scroll-region', DOC_ONLY, {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  tiny: docOnly(
    contract('data', 'disclosure', DOC_ONLY, {
      activation: 'native-control',
      composite: 'disclosure',
    }),
  ),
  scatter: docOnly(
    contract('data', 'scroll-region', DOC_ONLY, {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  histogram: docOnly(
    contract('data', 'scroll-region', DOC_ONLY, {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  stock: docOnly(
    contract('data', 'scroll-region', DOC_ONLY, {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  box: docOnly(
    contract('data', 'scroll-region', DOC_ONLY, {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  violin: docOnly(
    contract('data', 'scroll-region', DOC_ONLY, {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  chart: genux('GenUXSeriesChart'),
  listy: docOnly(contract('data', 'scroll-region', DOC_ONLY, { activation: 'delegated' })),
  badge: docOnly(
    contract('content', 'inline-intrinsic', DOC_ONLY, { activation: 'semantic-click' }),
  ),
  fab: docOnly(
    contract('action', 'overlay-adaptive', 'docs/src/react/GenUXFab.tsx', {
      activation: 'semantic-click',
      composite: 'menu',
    }),
  ),
  layout: docOnly(
    contract('content', 'stack-to-row', 'docs/src/react/GenUXLayout.tsx', {
      activation: 'delegated',
      composite: 'disclosure',
    }),
  ),
  grid: docOnly(contract('content', 'fluid-fill', 'docs/src/react/GenUXGrid.tsx')),
  flex: docOnly(contract('content', 'wrap-flow', 'docs/src/react/GenUXFlex.tsx')),
  space: docOnly(
    contract('content', 'wrap-flow', 'docs/src/react/GenUXSpace.tsx', { activation: 'delegated' }),
  ),
  menu: docOnly(
    contract('navigation', 'fluid-fill', 'docs/src/react/GenUXMenu.tsx', {
      activation: 'semantic-click',
      composite: 'menu',
    }),
  ),
  tabs: docOnly(
    contract('navigation', 'scroll-region', 'docs/src/react/GenUXTabs.tsx', {
      activation: 'semantic-click',
    }),
  ),
  affix: docOnly(
    contract('navigation', 'inline-intrinsic', 'docs/src/react/GenUXAffix.tsx', {
      activation: 'delegated',
    }),
  ),
  anchor: docOnly(
    contract('navigation', 'fluid-fill', 'docs/src/react/GenUXAnchor.tsx', {
      activation: 'semantic-click',
    }),
  ),
  'x-provider': docOnly(
    contract('ai', 'fluid-fill', 'docs/src/react/GenUXXProvider.tsx', { activation: 'delegated' }),
  ),
  welcome: docOnly(
    contract('ai', 'stack-to-row', 'docs/src/react/GenUXWelcome.tsx', { activation: 'delegated' }),
  ),
  prompts: docOnly(
    contract('ai', 'wrap-flow', 'docs/src/react/GenUXPrompts.tsx', {
      activation: 'semantic-click',
    }),
  ),
  think: docOnly(
    contract('ai', 'disclosure', 'docs/src/react/GenUXThink.tsx', {
      activation: 'semantic-click',
      composite: 'disclosure',
    }),
  ),
  'flow-graph': docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXFlowGraph.tsx', {
      activation: 'semantic-click',
    }),
  ),
  'flow-direction-graph': docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXFlowDirectionGraph.tsx', {
      activation: 'semantic-click',
    }),
  ),
  'organization-chart': docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXOrganizationChart.tsx', {
      activation: 'semantic-click',
    }),
  ),
  'indented-tree': docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXIndentedTree.tsx', {
      activation: 'semantic-click',
    }),
  ),
  'mind-map': docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXMindMap.tsx', {
      activation: 'semantic-click',
    }),
  ),
  'network-graph': docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXNetworkGraph.tsx', {
      activation: 'semantic-click',
    }),
  ),
  dendrogram: docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXDendrogram.tsx', {
      activation: 'semantic-click',
    }),
  ),
  fishbone: docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXFishbone.tsx', {
      activation: 'semantic-click',
    }),
  ),
  sender: docOnly(
    contract('ai', 'fluid-fill', 'docs/src/react/GenUXSender.tsx', {
      activation: 'native-control',
      caret: 'owns-caret',
    }),
  ),
  suggestion: docOnly(
    contract('ai', 'fluid-fill', 'docs/src/react/GenUXSuggestion.tsx', {
      activation: 'native-control',
      caret: 'owns-caret',
      composite: 'combobox',
    }),
  ),
  funnel: docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXFunnel.tsx', {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  waterfall: docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXWaterfall.tsx', {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  bullet: docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXBullet.tsx', {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  'bidirectional-bar': docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXBidirectionalBar.tsx', {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  treemap: docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXTreemap.tsx', {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  sunburst: docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXSunburst.tsx', {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  'circle-packing': docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXCirclePacking.tsx', {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  sankey: docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXSankey.tsx', {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  venn: docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXVenn.tsx', {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  price: docOnly(contract('data', 'inline-intrinsic', DOC_ONLY)),
  'masked-value': docOnly(
    contract('data', 'inline-intrinsic', DOC_ONLY, { activation: 'delegated' }),
  ),
  'rank-badge': docOnly(contract('data', 'scroll-region', DOC_ONLY, { activation: 'delegated' })),
  'social-proof': docOnly(
    contract('data', 'inline-intrinsic', DOC_ONLY, { activation: 'delegated' }),
  ),
  'trust-badge': docOnly(
    contract('data', 'inline-intrinsic', DOC_ONLY, { activation: 'delegated' }),
  ),
  'sla-indicator': docOnly(contract('data', 'fluid-fill', DOC_ONLY)),
  'sms-meter': docOnly(contract('field', 'fluid-fill', DOC_ONLY, { activation: 'delegated' })),
  'incoterm-timeline': docOnly(contract('data', 'stack-to-row', DOC_ONLY)),
  'social-login': docOnly(
    contract('action', 'stack-to-row', DOC_ONLY, { activation: 'delegated' }),
  ),
  'commerce-card': docOnly(
    contract('content', 'fluid-fill', DOC_ONLY, { activation: 'delegated' }),
  ),
  reviews: docOnly(contract('content', 'stack-to-row', DOC_ONLY, { activation: 'delegated' })),
  'search-preview': docOnly(
    contract('content', 'fluid-fill', DOC_ONLY, { activation: 'delegated' }),
  ),
  'share-preview': docOnly(contract('content', 'fluid-fill', DOC_ONLY)),
  'notification-preview': docOnly(
    contract('content', 'fluid-fill', DOC_ONLY, { activation: 'delegated' }),
  ),
  'layout-picker': docOnly(
    contract('choice', 'wrap-flow', DOC_ONLY, {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  'icon-picker': docOnly(
    contract('field', 'inline-intrinsic', DOC_ONLY, { activation: 'delegated' }),
  ),
  'command-search': docOnly(
    contract('navigation', 'overlay-adaptive', DOC_ONLY, {
      activation: 'delegated',
      caret: 'delegated',
      composite: 'combobox',
    }),
  ),
  'account-switcher': docOnly(
    contract('navigation', 'inline-intrinsic', DOC_ONLY, {
      activation: 'delegated',
      composite: 'menu',
    }),
  ),
  'region-selector': docOnly(
    contract('field', 'overlay-adaptive', DOC_ONLY, {
      activation: 'delegated',
      caret: 'delegated',
      composite: 'dialog',
    }),
  ),
  'consent-banner': docOnly(
    contract('feedback', 'stack-to-row', DOC_ONLY, { activation: 'delegated' }),
  ),
  'read-consent': docOnly(
    contract('choice', 'inline-intrinsic', DOC_ONLY, {
      activation: 'delegated',
      composite: 'dialog',
    }),
  ),
  'connection-bar': docOnly(
    contract('feedback', 'fluid-fill', DOC_ONLY, { activation: 'delegated' }),
  ),
  'bottom-bar': docOnly(
    contract('navigation', 'fluid-fill', DOC_ONLY, { activation: 'delegated' }),
  ),
  'drill-menu': docOnly(
    contract('navigation', 'overlay-adaptive', DOC_ONLY, {
      activation: 'delegated',
      composite: 'menu',
    }),
  ),
  'mega-menu': docOnly(contract('navigation', 'fluid-fill', DOC_ONLY, { activation: 'delegated' })),
  'price-tiers': docOnly(contract('data', 'wrap-flow', DOC_ONLY, { activation: 'delegated' })),
  'order-panel': docOnly(
    contract('field', 'fluid-fill', DOC_ONLY, { activation: 'delegated', caret: 'delegated' }),
  ),
  'cart-group': docOnly(contract('data', 'stack-to-row', DOC_ONLY, { activation: 'delegated' })),
  'filter-panel': docOnly(
    contract('field', 'disclosure', DOC_ONLY, {
      activation: 'delegated',
      caret: 'delegated',
      composite: 'disclosure',
    }),
  ),
  'question-list': docOnly(
    contract('content', 'disclosure', DOC_ONLY, {
      activation: 'delegated',
      caret: 'delegated',
      composite: 'disclosure',
    }),
  ),
  'variable-list': docOnly(contract('field', 'fluid-fill', DOC_ONLY, { activation: 'delegated' })),
  'variant-wizard': docOnly(
    contract('field', 'stack-to-row', DOC_ONLY, { activation: 'delegated', caret: 'delegated' }),
  ),
  'scan-input': docOnly(
    contract('field', 'fluid-fill', DOC_ONLY, { activation: 'delegated', caret: 'owns-caret' }),
  ),
  'csv-import': docOnly(contract('field', 'stack-to-row', DOC_ONLY, { activation: 'delegated' })),
  'word-cloud': docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXWordCloud.tsx', {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  folder: docOnly(
    contract('ai', 'split-panes', 'docs/src/react/GenUXFolder.tsx', {
      activation: 'semantic-click',
      composite: 'disclosure',
    }),
  ),
  'system-notification': docOnly(
    contract('feedback', 'inline-intrinsic', 'docs/src/react/GenUXSystemNotification.tsx', {
      activation: 'semantic-click',
    }),
  ),
  watermark: docOnly(
    contract('feedback', 'fluid-fill', 'docs/src/react/GenUXWatermark.tsx', {
      activation: 'none',
    }),
  ),
  'color-picker': docOnly(
    contract('field', 'stack-to-row', 'docs/src/react/GenUXColorPicker.tsx', {
      activation: 'native-control',
      caret: 'owns-caret',
    }),
  ),
  tooltip: docOnly(
    contract('feedback', 'fluid-fill', 'docs/src/react/GenUXTooltip.tsx', {
      activation: 'delegated',
    }),
  ),
  popover: docOnly(
    contract('feedback', 'fluid-fill', 'docs/src/react/GenUXPopover.tsx', {
      activation: 'delegated',
    }),
  ),
  spin: docOnly(
    contract('feedback', 'fluid-fill', 'docs/src/react/GenUXSpin.tsx', { activation: 'none' }),
  ),
  skeleton: docOnly(
    contract('feedback', 'fluid-fill', 'docs/src/react/GenUXSkeleton.tsx', { activation: 'none' }),
  ),
  progress: docOnly(
    contract('feedback', 'fluid-fill', 'docs/src/react/GenUXProgress.tsx', { activation: 'none' }),
  ),
  result: docOnly(
    contract('feedback', 'fluid-fill', 'docs/src/react/GenUXResult.tsx', { activation: 'none' }),
  ),
  app: docOnly(
    contract('feedback', 'fluid-fill', 'docs/src/react/GenUXApp.tsx', { activation: 'delegated' }),
  ),
  tour: docOnly(
    contract('feedback', 'fluid-fill', 'docs/src/react/GenUXTour.tsx', { activation: 'delegated' }),
  ),
  'border-beam': docOnly(
    contract('feedback', 'fluid-fill', 'docs/src/react/GenUXBorderBeam.tsx', {
      activation: 'none',
    }),
  ),
  'file-card': docOnly(
    contract('ai', 'fluid-fill', 'docs/src/react/GenUXFileCard.tsx', { activation: 'none' }),
  ),
  actions: docOnly(
    contract('ai', 'fluid-fill', 'docs/src/react/GenUXActions.tsx', { activation: 'delegated' }),
  ),
  attachments: docOnly(
    contract('ai', 'fluid-fill', 'docs/src/react/GenUXAttachments.tsx', {
      activation: 'delegated',
    }),
  ),
  'code-highlighter': docOnly(
    contract('ai', 'fluid-fill', 'docs/src/react/GenUXCodeHighlighter.tsx', {
      activation: 'delegated',
    }),
  ),
  conversations: docOnly(
    contract('ai', 'fluid-fill', 'docs/src/react/GenUXConversations.tsx', {
      activation: 'delegated',
    }),
  ),
  pie: docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXPie.tsx', { activation: 'none' }),
  ),
  gauge: docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXGauge.tsx', { activation: 'none' }),
  ),
  heatmap: docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXHeatmap.tsx', { activation: 'none' }),
  ),
  radar: docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXRadar.tsx', { activation: 'none' }),
  ),
  'radial-bar': docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXRadialBar.tsx', { activation: 'none' }),
  ),
  rose: docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXRose.tsx', { activation: 'none' }),
  ),
  liquid: docOnly(
    contract('data', 'scroll-region', 'docs/src/react/GenUXLiquid.tsx', { activation: 'none' }),
  ),
  rate: docOnly(
    contract('choice', 'wrap-flow', 'docs/src/react/GenUXRate.tsx', {
      activation: 'native-control',
      composite: 'radio-group',
    }),
  ),
  mentions: docOnly(
    contract('field', 'fluid-fill', 'docs/src/react/GenUXMentions.tsx', {
      activation: 'native-control',
      caret: 'owns-caret',
      composite: 'combobox',
    }),
  ),
  transfer: docOnly(
    contract('field', 'stack-to-row', 'docs/src/react/GenUXTransfer.tsx', {
      activation: 'native-control',
      composite: 'checkbox-group',
    }),
  ),
  divider: docOnly(
    contract('content', 'fluid-fill', 'docs/src/react/GenUXDivider.tsx', {
      activation: 'none',
      composite: 'separator',
    }),
  ),
  'tree-select': docOnly(
    contract('field', 'fluid-fill', 'docs/src/react/GenUXTreeSelect.tsx', {
      activation: 'native-control',
      composite: 'disclosure',
    }),
  ),
  tree: docOnly(
    contract('navigation', 'scroll-region', 'docs/src/react/GenUXTree.tsx', {
      activation: 'semantic-click',
      composite: 'disclosure',
    }),
  ),
} satisfies Record<string, DocSlugCoverage>;

export const DOC_SLUG_COVERAGE: Readonly<Record<string, DocSlugCoverage>> =
  Object.freeze(docSlugCoverage);

export function isAdaptiveComponentName(name: string): name is GenUXComponentName {
  return Object.hasOwn(ADAPTIVE_COMPONENT_COVERAGE, name);
}

/** Returns the registered contract; unknown names throw instead of falling back. */
export function adaptiveContractFor(name: string): ComponentAdaptiveContract {
  if (!isAdaptiveComponentName(name)) {
    throw new Error(`No adaptive contract is registered for ${JSON.stringify(name)}`);
  }
  return ADAPTIVE_COMPONENT_COVERAGE[name];
}

function includes(list: readonly string[], value: unknown): boolean {
  return typeof value === 'string' && list.includes(value);
}

function compareKeys(
  label: string,
  expected: readonly string[],
  mapped: readonly string[],
  problems: string[],
): void {
  const seen = new Set<string>();
  for (const key of expected) {
    if (seen.has(key)) problems.push(`duplicate ${label}: ${key}`);
    seen.add(key);
  }
  const mappedKeys = new Set(mapped);
  for (const key of seen) {
    if (!mappedKeys.has(key)) problems.push(`missing ${label}: ${key}`);
  }
  for (const key of mapped) {
    if (!seen.has(key)) problems.push(`extra ${label}: ${key}`);
  }
}

function checkContract(label: string, value: ComponentAdaptiveContract, problems: string[]): void {
  const input = value.inputContract;
  if (!includes(CONTRACT_FAMILIES, value.family)) problems.push(`${label}: unknown family`);
  if (!includes(CONTAINER_BEHAVIORS, value.containerBehavior)) {
    problems.push(`${label}: unknown container behavior`);
  }
  if (!includes(EVIDENCE_STATUSES, value.evidenceStatus)) {
    problems.push(`${label}: unknown evidence status`);
  }
  if (
    typeof value.sharedOwner !== 'string' ||
    !value.sharedOwner.startsWith('docs/src/') ||
    !/\.tsx?$/.test(value.sharedOwner) ||
    value.sharedOwner.includes('..') ||
    value.sharedOwner.includes(':')
  ) {
    problems.push(`${label}: shared owner must be a .ts or .tsx repository file under docs/src`);
  }
  if (!includes(ACTIVATIONS, input.activation)) problems.push(`${label}: unknown activation`);
  if (!includes(CARET_OWNERSHIPS, input.caret)) problems.push(`${label}: unknown caret ownership`);
  if (!includes(COMPOSITE_PATTERNS, input.composite)) problems.push(`${label}: unknown composite`);
  if (typeof input.pointerResize !== 'boolean')
    problems.push(`${label}: pointerResize must be boolean`);
  if (input.visualFocus !== 'tab-and-explicit-tv') {
    problems.push(`${label}: visual focus opens only with Tab or an explicit TV surface`);
  }
  if (input.spatialNavigation !== 'explicit-tv-opt-in') {
    problems.push(`${label}: spatial navigation must stay an explicit TV opt-in`);
  }
}

/**
 * Fails closed when the supplied GenUX names or catalog slugs differ from the mapping:
 * missing, extra and duplicated records all throw, and every contract is validated.
 */
export function assertAdaptiveCoverage(names: readonly string[], slugs: readonly string[]): void {
  const problems: string[] = [];
  compareKeys('GenUX component', names, Object.keys(ADAPTIVE_COMPONENT_COVERAGE), problems);
  compareKeys('catalog slug', slugs, Object.keys(DOC_SLUG_COVERAGE), problems);
  for (const [name, value] of Object.entries(ADAPTIVE_COMPONENT_COVERAGE)) {
    checkContract(name, value, problems);
  }
  for (const [slug, entry] of Object.entries(DOC_SLUG_COVERAGE)) {
    if (entry.kind === 'genux') {
      if (!isAdaptiveComponentName(entry.component)) {
        problems.push(`catalog slug ${slug}: unknown GenUX component ${entry.component}`);
      }
    } else if (entry.kind === 'doc-only') {
      checkContract(`catalog slug ${slug}`, entry.contract, problems);
    } else {
      problems.push(`catalog slug ${slug}: unknown coverage kind`);
    }
  }
  if (problems.length > 0) {
    throw new Error(`Adaptive coverage is incomplete: ${problems.join('; ')}`);
  }
}
