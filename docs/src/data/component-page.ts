// Page model of one documentation component route: the published source and test resources, the
// generated Astro example, the tab grouping and catalog neighbours. Pure server-side data; the
// route keeps the literal demo and stylesheet imports and the markup.
import packageManifest from '../../../package.json';
import documentationRules from './documentation-rules.json';
import type { ComponentDoc } from './catalog';
import { catalogOrder } from './component-navigation';
import { componentRoutes, islandBinding } from './component-routes';
import type { GenUXComponentName } from '../genux/contracts';

// Source locations published in each page's resources. Paths are relative to
// docs/src/react, docs/src/styles, docs/tests, docs/browser and docs/src/data.
// A route without an entry fails the documentation build gate until its adapter,
// styles and tests are named.
export interface ComponentSources {
  adapters?: readonly string[];
  styles: readonly string[];
  tests: readonly string[];
  browserTests?: readonly string[];
  /** Test helpers and guards, relative to the repository root; published as-is. */
  supportFiles?: readonly string[];
  catalogFiles?: readonly string[];
  /** Framework-free model sources, relative to docs/src. */
  modelFiles?: readonly string[];
  capabilities?: readonly GenUXComponentName[];
}
const uxCompletionTests = ['ux-completion.spec.ts'];
const uxPatternCatalog = ['catalog-ux-patterns.ts'];
const dataEntry = ['web.css', 'data-entry-catalog.css'];
const feedbackSources = ['components.css', 'genux-feedback.css', 'genux-card.css'];
export const componentSources: Readonly<Record<string, ComponentSources>> = {
  button: {
    adapters: ['GenUXButton.tsx'],
    styles: ['button-catalog.css'],
    tests: ['button-refresh'],
  },
  input: {
    adapters: ['NumberStepper.tsx', 'DataEntryCatalog.tsx'],
    styles: dataEntry,
    tests: ['patterns', 'data-entry-catalog'],
  },
  select: {
    adapters: ['GenUXPill.tsx', 'DataEntryCatalog.tsx'],
    styles: dataEntry,
    tests: ['patterns', 'data-entry-catalog'],
  },
  pill: {
    adapters: ['GenUXPill.tsx'],
    styles: ['pill-catalog.css'],
    tests: ['pill-refresh', 'pill-colors'],
  },
  card: {
    adapters: ['cards/GenUXCard.tsx'],
    styles: ['genux-card.css', 'card-catalog.css', 'genux-card-lab.css', 'genux-runtime.css'],
    tests: ['card', 'card-primitives'],
    capabilities: ['GenUXEntityCard', 'GenUXMetricCard', 'GenUXPurposeCard'],
  },
  splitter: {
    adapters: ['GenUXSplitter.tsx'],
    styles: ['genux-splitter.css', 'splitter-catalog.css'],
    tests: ['splitter', 'splitter-page'],
  },
  breadcrumb: {
    adapters: ['GenUXBreadcrumb.tsx'],
    styles: ['genux-breadcrumb.css', 'breadcrumb-catalog.css'],
    tests: ['breadcrumb'],
  },
  pagination: {
    adapters: ['GenUXPagination.tsx'],
    styles: ['genux-pagination.css', 'pagination-catalog.css'],
    tests: ['pagination', 'pagination-page'],
  },
  steps: {
    adapters: ['GenUXSteps.tsx'],
    styles: ['genux-steps.css', 'steps-catalog.css'],
    tests: ['steps', 'steps-page'],
  },
  autocomplete: {
    adapters: ['GenUXAutoComplete.tsx'],
    styles: ['genux-autocomplete.css', 'autocomplete-catalog.css'],
    tests: ['autocomplete', 'autocomplete-page'],
  },
  cascader: {
    adapters: ['GenUXCascader.tsx'],
    styles: ['genux-cascader.css', 'cascader-catalog.css'],
    tests: ['cascader', 'cascader-page'],
  },
  dropdown: {
    adapters: ['GenUXDropdown.tsx'],
    styles: ['genux-dropdown.css', 'dropdown-catalog.css'],
    tests: ['dropdown-page'],
  },
  checkbox: {
    adapters: ['DataEntryCatalog.tsx', 'GenUXSelectionVariants.tsx'],
    styles: [...dataEntry, 'genux-selection-variants.css'],
    tests: ['patterns', 'selection-size'],
  },
  radio: {
    adapters: ['GenUXSegmented.tsx', 'DataEntryCatalog.tsx', 'GenUXSelectionVariants.tsx'],
    styles: [...dataEntry, 'genux-selection-variants.css'],
    tests: ['patterns', 'selection-size'],
  },
  switch: {
    adapters: ['DataEntryCatalog.tsx', 'GenUXSelectionVariants.tsx'],
    styles: [...dataEntry, 'genux-selection-variants.css'],
    tests: ['patterns', 'selection-size'],
  },
  slider: {
    adapters: ['GenUXSlider.tsx', 'DataEntryCatalog.tsx'],
    styles: ['slider.css', 'data-entry-catalog.css'],
    tests: ['slider'],
  },
  accordion: {
    adapters: ['AccordionExamples.tsx'],
    styles: ['components.css'],
    tests: ['patterns'],
  },
  form: {
    adapters: ['FormExamples.tsx', 'DataEntryCatalog.tsx'],
    styles: dataEntry,
    tests: ['patterns', 'data-entry-catalog'],
  },
  drawer: {
    adapters: ['DrawerExamples.tsx', 'GenUXOverlay.tsx'],
    styles: ['components.css', 'genux-drawer-extensions.css'],
    tests: ['patterns'],
  },
  'empty-state': {
    adapters: ['GenUXEmptyState.tsx'],
    styles: ['components.css', 'genux-pagination.css', 'kit-collections.css'],
    tests: [],
    browserTests: ['refactoring-ui.spec.ts'],
    catalogFiles: ['catalog-content.ts'],
  },
  bubble: {
    adapters: ['GenUXBubble.tsx', 'GenUXSources.tsx', 'GenUXThoughtChain.tsx'],
    styles: ['genux-conversation.css'],
    tests: [],
    browserTests: ['conversation.spec.ts'],
    catalogFiles: ['catalog-bubble.ts'],
  },
  sources: {
    adapters: ['GenUXSources.tsx'],
    styles: ['genux-conversation.css'],
    tests: [],
    browserTests: ['conversation.spec.ts'],
    catalogFiles: ['catalog-sources.ts'],
  },
  'thought-chain': {
    adapters: ['GenUXThoughtChain.tsx'],
    styles: ['genux-conversation.css'],
    tests: [],
    browserTests: ['conversation.spec.ts'],
    catalogFiles: ['catalog-thought-chain.ts'],
  },
  timeline: {
    adapters: ['GenUXTimeline.tsx'],
    styles: ['genux-timeline.css'],
    tests: [],
    browserTests: ['collection-display.spec.ts'],
    catalogFiles: ['catalog-timeline.ts'],
  },
  calendar: {
    adapters: ['GenUXCalendar.tsx'],
    styles: ['genux-calendar.css'],
    tests: [],
    browserTests: ['collection-display.spec.ts'],
    catalogFiles: ['catalog-calendar.ts'],
  },
  masonry: {
    adapters: ['GenUXMasonry.tsx'],
    styles: ['genux-masonry.css'],
    tests: [],
    browserTests: ['collection-display.spec.ts'],
    catalogFiles: ['catalog-masonry.ts'],
  },
  'qr-code': {
    adapters: ['GenUXQRCode.tsx'],
    styles: ['genux-qr-code.css'],
    tests: [],
    browserTests: ['collection-display.spec.ts'],
    catalogFiles: ['catalog-qr-code.ts'],
  },
  descriptions: {
    adapters: ['GenUXDescriptions.tsx'],
    styles: ['genux-descriptions.css'],
    tests: [],
    browserTests: ['data-display.spec.ts'],
    catalogFiles: ['catalog-descriptions.ts'],
  },
  statistic: {
    adapters: ['GenUXStatistic.tsx'],
    styles: ['genux-statistic.css'],
    tests: [],
    browserTests: ['data-display.spec.ts'],
    catalogFiles: ['catalog-statistic.ts'],
  },
  image: {
    adapters: ['GenUXImage.tsx', 'GenUXMediaFrame.tsx', 'GenUXFeedback.tsx'],
    styles: ['genux-media.css', 'genux-feedback.css', 'genux-image.css'],
    tests: [],
    browserTests: ['drawer-feedback.spec.ts'],
    catalogFiles: ['catalog-image.ts'],
  },
  typography: {
    adapters: ['GenUXTypography.tsx'],
    styles: ['genux-typography.css'],
    tests: ['typography'],
    browserTests: ['typography.spec.ts'],
    catalogFiles: ['catalog-typography.ts'],
  },
  avatar: {
    adapters: ['GenUXAvatar.tsx'],
    styles: ['genux-avatar.css'],
    tests: [],
    browserTests: ['refactoring-ui.spec.ts'],
    catalogFiles: ['catalog-content.ts'],
  },
  toast: {
    adapters: ['GenUXFeedback.tsx'],
    styles: feedbackSources,
    tests: ['patterns'],
  },
  alert: {
    adapters: ['GenUXFeedback.tsx'],
    styles: feedbackSources,
    tests: ['patterns'],
  },
  notification: {
    adapters: ['GenUXFeedback.tsx'],
    styles: feedbackSources,
    tests: ['patterns'],
  },
  modal: {
    adapters: ['GenUXFeedback.tsx'],
    styles: feedbackSources,
    tests: ['patterns'],
  },
  popconfirm: {
    adapters: ['GenUXFeedback.tsx'],
    styles: feedbackSources,
    tests: ['patterns'],
  },
  'date-time': {
    adapters: ['GenUXDateTime.tsx'],
    styles: ['genux-date-time.css', 'data-entry-catalog.css'],
    tests: ['patterns'],
  },
  'data-table': {
    styles: ['workspace.css', 'workspace-collections.css', 'genux-avatar.css', 'kit-identity.css'],
    tests: ['workspace', 'kit-collections'],
  },
  'collection-views': {
    styles: ['workspace.css', 'workspace-collections.css', 'genux-avatar.css', 'kit-identity.css'],
    tests: ['workspace', 'kit-collections'],
  },
  'record-details': {
    styles: ['workspace.css', 'workspace-details.css'],
    tests: ['workspace', 'kit-records'],
  },
  'record-forms': {
    styles: ['workspace.css', 'workspace-forms.css'],
    tests: ['workspace'],
  },
  'record-workspace': {
    styles: [
      'workspace.css',
      'workspace-connected.css',
      'kit-collections.css',
      'kit-records.css',
      'genux-avatar.css',
      'kit-identity.css',
    ],
    tests: ['workspace-kit-core', 'kit-records', 'kit-collections'],
    browserTests: ['ux-collection.spec.ts'],
  },
  media: {
    adapters: ['GenUXMediaFrame.tsx', 'GenUXScreenshot.tsx'],
    styles: ['genux-media.css', 'genux-screenshot.css'],
    tests: [],
    browserTests: uxCompletionTests,
    catalogFiles: uxPatternCatalog,
  },
  'content-patterns': {
    adapters: ['GenUXIconList.tsx', 'GenUXQuote.tsx', 'GenUXAvatarGroup.tsx', 'GenUXAvatar.tsx'],
    styles: ['genux-avatar.css', 'genux-content-patterns.css'],
    tests: [],
    browserTests: uxCompletionTests,
    catalogFiles: uxPatternCatalog,
  },
  carousel: {
    adapters: ['GenUXCarousel.tsx', 'GenUXMediaFrame.tsx'],
    styles: ['genux-media.css', 'genux-carousel.css'],
    tests: [],
    browserTests: uxCompletionTests,
    catalogFiles: uxPatternCatalog,
  },
  upload: {
    adapters: ['GenUXUpload.tsx'],
    styles: ['genux-upload.css'],
    tests: [],
    browserTests: uxCompletionTests,
    catalogFiles: uxPatternCatalog,
  },
  'rich-menu': {
    adapters: ['GenUXRichMenu.tsx', 'GenUXDropdown.tsx'],
    styles: ['genux-dropdown.css', 'genux-rich-menu.css'],
    tests: [],
    browserTests: uxCompletionTests,
    catalogFiles: uxPatternCatalog,
  },
  line: {
    adapters: ['GenUXLine.tsx', 'ChartFrame.tsx', 'ChartData.tsx', 'ChartTrend.tsx'],
    styles: ['genux-chart.css', 'genux-line.css'],
    tests: [],
    browserTests: ['line.spec.ts'],
    catalogFiles: ['catalog-line.ts'],
  },
  area: {
    adapters: ['GenUXArea.tsx', 'ChartFrame.tsx', 'ChartData.tsx', 'ChartTrend.tsx'],
    styles: ['genux-chart.css', 'genux-line.css', 'genux-chart-variants.css'],
    tests: [],
    browserTests: ['chart-variants.spec.ts'],
    catalogFiles: ['catalog-area.ts'],
  },
  bar: {
    adapters: ['GenUXBar.tsx', 'ChartFrame.tsx', 'ChartData.tsx'],
    styles: ['genux-chart.css', 'genux-line.css', 'genux-chart-variants.css'],
    tests: [],
    browserTests: ['chart-variants.spec.ts'],
    catalogFiles: ['catalog-bar.ts'],
  },
  'dual-axes': {
    adapters: ['GenUXDualAxes.tsx', 'ChartFrame.tsx', 'ChartData.tsx', 'ChartTrend.tsx'],
    styles: ['genux-chart.css', 'genux-line.css', 'genux-chart-variants.css'],
    tests: [],
    browserTests: ['chart-variants.spec.ts'],
    catalogFiles: ['catalog-dual-axes.ts'],
  },
  tiny: {
    adapters: ['GenUXTiny.tsx', 'ChartFrame.tsx', 'ChartData.tsx'],
    styles: ['genux-chart.css', 'genux-line.css', 'genux-chart-variants.css', 'genux-card.css'],
    tests: [],
    browserTests: ['chart-variants.spec.ts'],
    catalogFiles: ['catalog-tiny.ts'],
  },
  scatter: {
    adapters: ['GenUXScatter.tsx', 'ChartFrame.tsx', 'StatPlot.tsx'],
    styles: ['genux-chart.css', 'genux-line.css', 'genux-statistics.css'],
    tests: [],
    browserTests: ['statistics.spec.ts'],
    catalogFiles: ['catalog-scatter.ts'],
  },
  histogram: {
    adapters: ['GenUXHistogram.tsx', 'ChartFrame.tsx', 'StatPlot.tsx'],
    styles: ['genux-chart.css', 'genux-line.css', 'genux-statistics.css'],
    tests: [],
    browserTests: ['statistics.spec.ts'],
    catalogFiles: ['catalog-histogram.ts'],
  },
  stock: {
    adapters: ['GenUXStock.tsx', 'ChartFrame.tsx', 'StatPlot.tsx'],
    styles: ['genux-chart.css', 'genux-line.css', 'genux-statistics.css'],
    tests: [],
    browserTests: ['statistics.spec.ts'],
    catalogFiles: ['catalog-stock.ts'],
  },
  box: {
    adapters: ['GenUXBox.tsx', 'ChartFrame.tsx', 'StatPlot.tsx', 'DistributionPlot.tsx'],
    styles: ['genux-chart.css', 'genux-line.css', 'genux-statistics.css'],
    tests: [],
    browserTests: ['statistics.spec.ts'],
    catalogFiles: ['catalog-box.ts'],
  },
  violin: {
    adapters: ['GenUXViolin.tsx', 'ChartFrame.tsx', 'StatPlot.tsx', 'DistributionPlot.tsx'],
    styles: ['genux-chart.css', 'genux-line.css', 'genux-statistics.css'],
    tests: [],
    browserTests: ['statistics.spec.ts'],
    catalogFiles: ['catalog-violin.ts'],
  },
  chart: {
    adapters: ['GenUXChart.tsx'],
    styles: ['genux-chart.css'],
    tests: [],
    browserTests: uxCompletionTests,
    catalogFiles: uxPatternCatalog,
  },
  listy: {
    adapters: [
      'ListyBasicPatterns.tsx',
      'ListyControlPatterns.tsx',
      'ListyReorderPattern.tsx',
      'ListyDataPatterns.tsx',
      'GenUXListy.tsx',
      'GenUXListyItem.tsx',
      'GenUXAvatar.tsx',
    ],
    styles: ['genux-listy.css', 'genux-avatar.css', 'genux-selection-variants.css'],
    tests: [],
    browserTests: ['listy-cascader.spec.ts'],
    catalogFiles: ['catalog-listy.ts'],
  },
  badge: {
    adapters: ['GenUXBadge.tsx', 'GenUXButton.tsx', 'GenUXAvatar.tsx'],
    styles: ['genux-badge.css', 'genux-avatar.css'],
    tests: [],
    browserTests: ['badge-radius.spec.ts'],
    catalogFiles: ['catalog-badge.ts'],
  },
  fab: {
    adapters: [
      'GenUXFab.tsx',
      'fab/useFab.ts',
      'fab/useFabPosition.ts',
      'fab/FabIcon.tsx',
      'GenUXButton.tsx',
      'GenUXBadge.tsx',
      'GenUXOverlay.tsx',
    ],
    modelFiles: ['fab/types.ts', 'fab/options.ts', 'fab/geometry.ts', 'fab/motion.ts'],
    styles: ['genux-fab.css', 'genux-badge.css'],
    tests: ['fab', 'component-motion', 'interaction-stability'],
    browserTests: ['fab.spec.ts'],
    supportFiles: ['docs/tests/fab-harness.mjs', 'tools/fab-motion-guard.mjs'],
    catalogFiles: ['catalog-fab.ts', 'fab-tokens.json'],
  },
  layout: {
    adapters: ['GenUXLayout.tsx', 'GenUXMenu.tsx'],
    styles: ['genux-layout.css', 'genux-menu.css', 'genux-avatar.css', 'genux-badge.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-layout.ts'],
  },
  grid: {
    adapters: ['GenUXGrid.tsx', 'GenUXFlex.tsx'],
    styles: ['genux-grid.css', 'genux-flex.css', 'genux-badge.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-grid.ts'],
  },
  flex: {
    adapters: ['GenUXFlex.tsx'],
    styles: ['genux-flex.css', 'genux-avatar.css', 'genux-badge.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-flex.ts'],
  },
  space: {
    adapters: ['GenUXSpace.tsx'],
    styles: ['genux-space.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-space.ts'],
  },
  menu: {
    adapters: ['GenUXMenu.tsx'],
    styles: ['genux-menu.css', 'genux-badge.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-menu.ts'],
  },
  tabs: {
    adapters: ['GenUXTabs.tsx'],
    styles: ['genux-tabs.css', 'genux-badge.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-tabs.ts'],
  },
  affix: {
    adapters: ['GenUXAffix.tsx'],
    styles: ['genux-affix.css', 'genux-badge.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-affix.ts'],
  },
  anchor: {
    adapters: ['GenUXAnchor.tsx', 'GenUXAffix.tsx'],
    styles: ['genux-anchor.css', 'genux-affix.css', 'genux-badge.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-anchor.ts'],
  },
  'x-provider': {
    adapters: ['GenUXXProvider.tsx'],
    styles: [
      'genux-x-provider.css',
      'genux-prompts.css',
      'genux-space.css',
      'genux-think.css',
      'genux-welcome.css',
    ],
    tests: ['component-additions'],
    catalogFiles: ['catalog-x-provider.ts'],
  },
  welcome: {
    adapters: ['GenUXWelcome.tsx', 'GenUXXProvider.tsx'],
    styles: ['genux-welcome.css', 'genux-prompts.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-welcome.ts'],
  },
  prompts: {
    adapters: ['GenUXPrompts.tsx', 'GenUXXProvider.tsx'],
    styles: ['genux-prompts.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-prompts.ts'],
  },
  think: {
    adapters: ['GenUXThink.tsx', 'GenUXXProvider.tsx'],
    styles: ['genux-think.css', 'genux-space.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-think.ts'],
  },
  'flow-graph': {
    adapters: ['GenUXFlowGraph.tsx', 'GenUXGraph.tsx'],
    styles: ['genux-graph.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-flow-graph.ts'],
  },
  'flow-direction-graph': {
    adapters: ['GenUXFlowDirectionGraph.tsx', 'GenUXGraph.tsx'],
    styles: ['genux-graph.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-flow-direction-graph.ts'],
  },
  'organization-chart': {
    adapters: ['GenUXOrganizationChart.tsx', 'GenUXGraph.tsx'],
    styles: ['genux-graph.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-organization-chart.ts'],
  },
  'indented-tree': {
    adapters: ['GenUXIndentedTree.tsx', 'GenUXGraph.tsx'],
    styles: ['genux-graph.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-indented-tree.ts'],
  },
  'mind-map': {
    adapters: ['GenUXMindMap.tsx', 'GenUXGraph.tsx'],
    styles: ['genux-graph.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-mind-map.ts'],
  },
  'network-graph': {
    adapters: ['GenUXNetworkGraph.tsx', 'GenUXGraph.tsx'],
    styles: ['genux-graph.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-network-graph.ts'],
  },
  dendrogram: {
    adapters: ['GenUXDendrogram.tsx', 'GenUXGraph.tsx'],
    styles: ['genux-graph.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-dendrogram.ts'],
  },
  fishbone: {
    adapters: ['GenUXFishbone.tsx', 'GenUXGraph.tsx'],
    styles: ['genux-graph.css'],
    tests: ['component-additions'],
    catalogFiles: ['catalog-fishbone.ts'],
  },
  sender: {
    adapters: ['GenUXSender.tsx', 'GenUXXProvider.tsx'],
    styles: ['genux-composer.css'],
    tests: ['composer-additions'],
    catalogFiles: ['catalog-sender.ts'],
  },
  suggestion: {
    adapters: ['GenUXSuggestion.tsx', 'GenUXSender.tsx', 'GenUXXProvider.tsx'],
    styles: ['genux-composer.css'],
    tests: ['composer-additions'],
    catalogFiles: ['catalog-suggestion.ts'],
  },
  funnel: {
    adapters: ['GenUXFunnel.tsx', 'ChartShare.tsx', 'ChartFrame.tsx', 'StatPlot.tsx'],
    styles: ['genux-chart-share.css'],
    tests: ['share-chart-additions'],
    catalogFiles: ['catalog-funnel.ts'],
  },
  waterfall: {
    adapters: ['GenUXWaterfall.tsx', 'ChartShare.tsx', 'ChartFrame.tsx', 'StatPlot.tsx'],
    styles: ['genux-chart-share.css'],
    tests: ['share-chart-additions'],
    catalogFiles: ['catalog-waterfall.ts'],
  },
  bullet: {
    adapters: ['GenUXBullet.tsx', 'ChartShare.tsx', 'ChartFrame.tsx', 'StatPlot.tsx'],
    styles: ['genux-chart-share.css'],
    tests: ['share-chart-additions'],
    catalogFiles: ['catalog-bullet.ts'],
  },
  'bidirectional-bar': {
    adapters: ['GenUXBidirectionalBar.tsx', 'ChartShare.tsx', 'ChartFrame.tsx', 'StatPlot.tsx'],
    styles: ['genux-chart-share.css'],
    tests: ['share-chart-additions'],
    catalogFiles: ['catalog-bidirectional-bar.ts'],
  },
  treemap: {
    adapters: ['GenUXTreemap.tsx', 'ChartNest.tsx', 'ChartFrame.tsx', 'StatPlot.tsx'],
    styles: ['genux-chart-nest.css'],
    tests: ['nest-chart-additions'],
    catalogFiles: ['catalog-treemap.ts'],
  },
  sunburst: {
    adapters: ['GenUXSunburst.tsx', 'ChartNest.tsx', 'ChartFrame.tsx', 'StatPlot.tsx'],
    styles: ['genux-chart-nest.css'],
    tests: ['nest-chart-additions'],
    catalogFiles: ['catalog-sunburst.ts'],
  },
  'circle-packing': {
    adapters: ['GenUXCirclePacking.tsx', 'ChartNest.tsx', 'ChartFrame.tsx', 'StatPlot.tsx'],
    styles: ['genux-chart-nest.css'],
    tests: ['nest-chart-additions'],
    catalogFiles: ['catalog-circle-packing.ts'],
  },
  sankey: {
    adapters: ['GenUXSankey.tsx', 'ChartFrame.tsx', 'StatPlot.tsx'],
    styles: ['genux-chart-relation.css'],
    tests: ['relation-chart-additions'],
    catalogFiles: ['catalog-sankey.ts'],
  },
  venn: {
    adapters: ['GenUXVenn.tsx', 'ChartFrame.tsx', 'StatPlot.tsx'],
    styles: ['genux-chart-relation.css'],
    tests: ['relation-chart-additions'],
    catalogFiles: ['catalog-venn.ts'],
  },
  price: {
    adapters: ['GenUXPrice.tsx'],
    styles: ['genux-price.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-price.ts'],
  },
  'masked-value': {
    adapters: ['GenUXMaskedValue.tsx'],
    styles: ['genux-masked-value.css', 'genux-status.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-masked-value.ts'],
  },
  'rank-badge': {
    adapters: ['GenUXRankBadge.tsx'],
    styles: ['genux-rank-badge.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-rank-badge.ts'],
  },
  'social-proof': {
    adapters: ['GenUXSocialProof.tsx'],
    styles: ['genux-social-proof.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-social-proof.ts'],
  },
  'trust-badge': {
    adapters: ['GenUXTrustBadge.tsx'],
    styles: ['genux-trust-badge.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-trust-badge.ts'],
  },
  'sla-indicator': {
    adapters: ['GenUXSlaIndicator.tsx'],
    styles: ['genux-statistic.css', 'genux-status.css', 'genux-sla-indicator.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-sla-indicator.ts'],
  },
  'sms-meter': {
    adapters: ['GenUXSmsMeter.tsx'],
    styles: ['genux-sms-meter.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-sms-meter.ts'],
  },
  'incoterm-timeline': {
    adapters: ['GenUXIncotermTimeline.tsx'],
    styles: ['genux-steps.css', 'genux-incoterm-timeline.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-incoterm-timeline.ts'],
  },
  'social-login': {
    adapters: ['GenUXSocialLogin.tsx'],
    styles: ['genux-social-login.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-social-login.ts'],
  },
  'commerce-card': {
    adapters: ['GenUXCommerceCard.tsx', 'cards/GenUXCard.tsx', 'Thumbnail.tsx'],
    styles: ['genux-card.css', 'genux-price.css', 'genux-commerce-card.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-commerce-card.ts'],
  },
  reviews: {
    adapters: ['GenUXReviews.tsx'],
    styles: [
      'genux-flex.css',
      'data-entry-catalog.css',
      'genux-rate.css',
      'genux-avatar.css',
      'genux-media.css',
      'genux-feedback.css',
      'genux-image.css',
      'genux-reviews.css',
    ],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-reviews.ts'],
  },
  'search-preview': {
    adapters: ['GenUXSearchPreview.tsx', 'cards/GenUXCard.tsx'],
    styles: ['genux-card.css', 'genux-typography.css', 'genux-search-result.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-search-preview.ts'],
  },
  'share-preview': {
    adapters: ['GenUXSharePreview.tsx', 'cards/GenUXCard.tsx'],
    styles: [
      'genux-card.css',
      'genux-media.css',
      'genux-feedback.css',
      'genux-image.css',
      'genux-share-card.css',
    ],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-share-preview.ts'],
  },
  'notification-preview': {
    adapters: ['GenUXNotificationPreview.tsx', 'cards/GenUXCard.tsx'],
    styles: [
      'genux-card.css',
      'genux-feedback.css',
      'genux-badge.css',
      'genux-tabs.css',
      'data-entry-catalog.css',
      'genux-message-view.css',
    ],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-notification-preview.ts'],
  },
  'layout-picker': {
    adapters: ['GenUXLayoutPicker.tsx', 'GenUXRadioCards.tsx'],
    styles: ['data-entry-catalog.css', 'genux-selection-variants.css', 'genux-layout-picker.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-layout-picker.ts'],
  },
  'icon-picker': {
    adapters: ['GenUXIconPicker.tsx'],
    styles: ['data-entry-catalog.css', 'genux-status.css', 'genux-icon-picker.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-icon-picker.ts'],
  },
  'command-search': {
    adapters: ['GenUXCommandSearch.tsx'],
    styles: [
      'genux-flex.css',
      'data-entry-catalog.css',
      'genux-feedback.css',
      'genux-command-search.css',
    ],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-command-search.ts'],
  },
  'account-switcher': {
    adapters: ['GenUXAccountSwitcher.tsx'],
    styles: ['genux-dropdown.css', 'genux-avatar.css', 'genux-account-switcher.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-account-switcher.ts'],
  },
  'region-selector': {
    adapters: ['GenUXRegionSelector.tsx'],
    styles: [
      'genux-flex.css',
      'data-entry-catalog.css',
      'genux-feedback.css',
      'genux-region-selector.css',
    ],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-region-selector.ts'],
  },
  'consent-banner': {
    adapters: ['GenUXConsentBanner.tsx'],
    styles: [
      'genux-flex.css',
      'data-entry-catalog.css',
      'genux-selection-variants.css',
      'genux-consent-banner.css',
    ],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-consent-banner.ts'],
  },
  'read-consent': {
    adapters: ['GenUXReadConsent.tsx'],
    styles: [
      'data-entry-catalog.css',
      'genux-selection-variants.css',
      'genux-feedback.css',
      'genux-read-consent.css',
    ],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-read-consent.ts'],
  },
  'connection-bar': {
    adapters: ['GenUXConnectionBar.tsx'],
    styles: ['genux-flex.css', 'genux-feedback.css', 'genux-connection-bar.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-connection-bar.ts'],
  },
  'bottom-bar': {
    adapters: ['GenUXBottomBar.tsx'],
    styles: ['genux-badge.css', 'genux-flex.css', 'genux-bottom-bar.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-bottom-bar.ts'],
  },
  'drill-menu': {
    adapters: ['GenUXDrillMenu.tsx'],
    styles: ['genux-flex.css', 'genux-badge.css', 'genux-menu.css', 'genux-drill-menu.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-drill-menu.ts'],
  },
  'mega-menu': {
    adapters: ['GenUXMegaMenu.tsx'],
    styles: ['genux-badge.css', 'genux-menu.css', 'genux-status.css', 'genux-mega-menu.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-mega-menu.ts'],
  },
  'price-tiers': {
    adapters: ['GenUXPriceTiers.tsx', 'GenUXRadioCards.tsx', 'GenUXPrice.tsx'],
    styles: [
      'genux-flex.css',
      'data-entry-catalog.css',
      'genux-selection-variants.css',
      'genux-price.css',
      'genux-price-tiers.css',
    ],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-price-tiers.ts'],
  },
  'order-panel': {
    adapters: ['GenUXOrderPanel.tsx', 'cards/GenUXCard.tsx'],
    styles: [
      'genux-flex.css',
      'data-entry-catalog.css',
      'genux-card.css',
      'genux-price.css',
      'genux-order-panel.css',
    ],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-order-panel.ts'],
  },
  'cart-group': {
    adapters: ['GenUXCartGroup.tsx', 'cards/GenUXCard.tsx', 'Thumbnail.tsx'],
    styles: [
      'data-entry-catalog.css',
      'genux-selection-variants.css',
      'genux-card.css',
      'genux-commerce-card.css',
      'genux-price.css',
      'genux-cart-group.css',
    ],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-cart-group.ts'],
  },
  'filter-panel': {
    adapters: ['GenUXFilterPanel.tsx', 'GenUXAccordion.tsx'],
    styles: [
      'genux-flex.css',
      'slider.css',
      'data-entry-catalog.css',
      'genux-selection-variants.css',
      'genux-tree.css',
      'genux-filter-panel.css',
    ],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-filter-panel.ts'],
  },
  'question-list': {
    adapters: ['GenUXQuestionList.tsx', 'GenUXAccordion.tsx'],
    styles: ['data-entry-catalog.css', 'genux-feedback.css', 'genux-question-list.css'],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-question-list.ts'],
  },
  'variable-list': {
    adapters: ['GenUXVariableList.tsx'],
    styles: [
      'genux-flex.css',
      'genux-feedback.css',
      'data-entry-catalog.css',
      'genux-variable-list.css',
    ],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-variable-list.ts'],
  },
  'variant-wizard': {
    adapters: ['GenUXVariantWizard.tsx'],
    styles: [
      'genux-flex.css',
      'data-entry-catalog.css',
      'genux-steps.css',
      'genux-feedback.css',
      'genux-variant-wizard.css',
    ],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-variant-wizard.ts'],
  },
  'scan-input': {
    adapters: ['GenUXScanInput.tsx'],
    styles: [
      'genux-flex.css',
      'data-entry-catalog.css',
      'genux-feedback.css',
      'genux-scan-input.css',
    ],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-scan-input.ts'],
  },
  'csv-import': {
    adapters: ['GenUXCsvImport.tsx'],
    styles: [
      'genux-flex.css',
      'data-entry-catalog.css',
      'genux-upload.css',
      'genux-steps.css',
      'genux-feedback.css',
      'genux-csv-import.css',
    ],
    tests: ['commerce-additions'],
    browserTests: ['commerce-additions.spec.ts'],
    catalogFiles: ['catalog-csv-import.ts'],
  },
  'word-cloud': {
    adapters: ['GenUXWordCloud.tsx', 'ChartFrame.tsx', 'StatPlot.tsx'],
    styles: ['genux-chart-relation.css'],
    tests: ['relation-chart-additions'],
    catalogFiles: ['catalog-word-cloud.ts'],
  },
  folder: {
    adapters: ['GenUXFolder.tsx', 'GenUXXProvider.tsx'],
    styles: ['genux-folder.css'],
    tests: ['composer-additions'],
    catalogFiles: ['catalog-folder.ts'],
  },
  'system-notification': {
    adapters: ['GenUXSystemNotification.tsx', 'GenUXXProvider.tsx'],
    styles: ['genux-folder.css'],
    tests: ['composer-additions'],
    catalogFiles: ['catalog-system-notification.ts'],
  },
  watermark: {
    adapters: ['GenUXWatermark.tsx'],
    styles: ['genux-watermark.css'],
    tests: ['tree-field-additions'],
    catalogFiles: ['catalog-watermark.ts'],
  },
  'color-picker': {
    adapters: ['GenUXColorPicker.tsx'],
    styles: ['genux-color-picker.css'],
    tests: ['tree-field-additions'],
    catalogFiles: ['catalog-color-picker.ts'],
  },
  tooltip: {
    adapters: ['GenUXTooltip.tsx'],
    styles: ['genux-status.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-tooltip.ts'],
  },
  popover: {
    adapters: ['GenUXPopover.tsx'],
    styles: ['genux-status.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-popover.ts'],
  },
  spin: {
    adapters: ['GenUXSpin.tsx'],
    styles: ['genux-status.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-spin.ts'],
  },
  skeleton: {
    adapters: ['GenUXSkeleton.tsx'],
    styles: ['genux-status.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-skeleton.ts'],
  },
  progress: {
    adapters: ['GenUXProgress.tsx'],
    styles: ['genux-status.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-progress.ts'],
  },
  result: {
    adapters: ['GenUXResult.tsx'],
    styles: ['genux-status.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-result.ts'],
  },
  app: {
    adapters: ['GenUXApp.tsx', 'GenUXFeedback.tsx'],
    styles: ['genux-feedback.css', 'genux-status.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-app.ts'],
  },
  tour: {
    adapters: ['GenUXTour.tsx'],
    styles: ['genux-status.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-tour.ts'],
  },
  'border-beam': {
    adapters: ['GenUXBorderBeam.tsx'],
    styles: ['genux-status.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-border-beam.ts'],
  },
  'file-card': {
    adapters: ['GenUXFileCard.tsx'],
    styles: ['genux-reply.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-file-card.ts'],
  },
  actions: {
    adapters: ['GenUXActions.tsx'],
    styles: ['genux-reply.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-actions.ts'],
  },
  attachments: {
    adapters: ['GenUXAttachments.tsx', 'GenUXFileCard.tsx'],
    styles: ['genux-reply.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-attachments.ts'],
  },
  'code-highlighter': {
    adapters: ['GenUXCodeHighlighter.tsx', 'GenUXActions.tsx'],
    styles: ['genux-reply.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-code-highlighter.ts'],
  },
  conversations: {
    adapters: ['GenUXConversations.tsx'],
    styles: ['genux-reply.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-conversations.ts'],
  },
  pie: {
    adapters: ['GenUXPie.tsx', 'ChartFrame.tsx', 'PolarPlot.tsx'],
    styles: ['genux-chart.css', 'genux-polar.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-pie.ts'],
  },
  gauge: {
    adapters: ['GenUXGauge.tsx', 'ChartFrame.tsx', 'PolarPlot.tsx'],
    styles: ['genux-chart.css', 'genux-polar.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-gauge.ts'],
  },
  heatmap: {
    adapters: ['GenUXHeatmap.tsx', 'ChartFrame.tsx', 'PolarPlot.tsx'],
    styles: ['genux-chart.css', 'genux-polar.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-heatmap.ts'],
  },
  radar: {
    adapters: ['GenUXRadar.tsx', 'ChartFrame.tsx', 'PolarPlot.tsx'],
    styles: ['genux-chart.css', 'genux-polar.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-radar.ts'],
  },
  'radial-bar': {
    adapters: ['GenUXRadialBar.tsx', 'ChartFrame.tsx', 'PolarPlot.tsx'],
    styles: ['genux-chart.css', 'genux-polar.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-radial-bar.ts'],
  },
  rose: {
    adapters: ['GenUXRose.tsx', 'ChartFrame.tsx', 'PolarPlot.tsx'],
    styles: ['genux-chart.css', 'genux-polar.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-rose.ts'],
  },
  liquid: {
    adapters: ['GenUXLiquid.tsx', 'ChartFrame.tsx', 'PolarPlot.tsx'],
    styles: ['genux-chart.css', 'genux-polar.css'],
    tests: ['status-reply-plots'],
    catalogFiles: ['catalog-liquid.ts'],
  },
  rate: {
    adapters: ['GenUXRate.tsx'],
    styles: ['genux-rate.css'],
    tests: ['tree-field-additions'],
    catalogFiles: ['catalog-rate.ts'],
  },
  mentions: {
    adapters: ['GenUXMentions.tsx'],
    styles: ['genux-mentions.css'],
    tests: ['tree-field-additions'],
    catalogFiles: ['catalog-mentions.ts'],
  },
  transfer: {
    adapters: ['GenUXTransfer.tsx'],
    styles: ['genux-transfer.css'],
    tests: ['tree-field-additions'],
    catalogFiles: ['catalog-transfer.ts'],
  },
  divider: {
    adapters: ['GenUXDivider.tsx'],
    styles: ['genux-divider.css'],
    tests: ['tree-field-additions'],
    catalogFiles: ['catalog-divider.ts'],
  },
  'tree-select': {
    adapters: ['GenUXTreeSelect.tsx'],
    modelFiles: ['react/GenUXTreeData.ts'],
    styles: ['genux-tree-select.css'],
    tests: ['tree-field-additions'],
    catalogFiles: ['catalog-tree-select.ts'],
  },
  tree: {
    adapters: ['GenUXTree.tsx'],
    modelFiles: ['react/GenUXTreeData.ts'],
    styles: ['genux-tree.css'],
    tests: ['tree-field-additions'],
    catalogFiles: ['catalog-tree.ts'],
  },
};

/** Import binding the generated example uses for one stylesheet file name. */
const styleBinding = (file: string) =>
  file
    .slice(0, -'.css'.length)
    .split('-')
    .map((part, index) => (index ? part.charAt(0).toUpperCase() + part.slice(1) : part))
    .join('') + 'Styles';

/** Astro page source that renders the route's island with the route's stylesheets. */
export function astroExample(
  component: ComponentDoc,
  sheetFiles: readonly string[],
): string | undefined {
  const island = componentRoutes[component.slug];
  if (!componentSources[component.slug] || !island) return undefined;
  const binding = islandBinding(island);
  const named = island.exportName !== 'default';
  const headLinks = sheetFiles.length
    ? [
        '  <Fragment slot="head">',
        ...sheetFiles.map(file => `    <link rel="stylesheet" href={${styleBinding(file)}} />`),
        '  </Fragment>',
      ]
    : [];
  return [
    '---',
    '// src/pages/example.astro',
    "import DocsLayout from '../layouts/DocsLayout.astro';",
    `import ${named ? `{ ${binding} }` : binding} from '../react/${island.module}';`,
    ...sheetFiles.map(file => `import ${styleBinding(file)} from '../styles/${file}?url';`),
    '---',
    '',
    `<DocsLayout title="${component.title}" description="Static page with one trusted React island.">`,
    ...headLinks,
    `  <${binding} documentation client:load />`,
    '</DocsLayout>',
  ].join('\n');
}

/** Source groups listed under "Source and resources", as repository-relative paths. */
export function resourceGroups(slug: string) {
  const sources = componentSources[slug];
  const island = componentRoutes[slug];
  const adapterPaths =
    sources && island
      ? [
          ...[island.module + '.tsx', ...(sources.adapters ?? []), 'ExamplePreview.tsx'].map(
            file => 'docs/src/react/' + file,
          ),
          ...(sources.modelFiles ?? []).map(file => 'docs/src/' + file),
        ]
      : [];
  return [
    {
      kind: 'catalog',
      label: 'Component catalog data',
      paths: [
        ...(sources?.catalogFiles ?? []).map(file => 'docs/src/data/' + file),
        'docs/src/data/catalog.ts',
      ],
    },
    {
      kind: 'route',
      label: 'Astro route and layout',
      paths: [
        'docs/src/pages/components/[slug].astro',
        'docs/src/layouts/DocsLayout.astro',
        'docs/src/components/DocumentationNav.astro',
        'docs/src/pages/preview-code/[id].json.ts',
        'tools/docs-preview-code.mjs',
      ],
    },
    {
      kind: 'adapter',
      label: 'React adapters',
      paths: adapterPaths,
    },
    {
      kind: 'styles',
      label: 'Styles and tokens',
      paths: [
        ...(sources?.styles ?? []).map(file => 'docs/src/styles/' + file),
        'docs/src/styles/preview-document.css',
        'docs/src/styles/preview-workbench.css',
        'docs/src/components/shell/layout.css',
        'docs/src/styles/docs.css',
        'docs/src/styles/documentation.css',
        'docs/src/theme.ts',
      ],
    },
    { kind: 'instructions', label: 'Agent instructions', paths: ['docs/AGENTS.md', 'AGENTS.md'] },
    {
      kind: 'tests',
      label: 'Regression tests',
      paths: [
        ...[...(sources?.tests ?? []), 'documentation-presentation'].map(
          name => 'docs/tests/' + name + '.test.mjs',
        ),
        ...(sources?.browserTests ?? []).map(file => 'docs/browser/' + file),
        ...(sources?.supportFiles ?? []),
      ],
    },
    {
      kind: 'genux',
      label: 'GenUX contracts and trusted renderer',
      paths: [
        'docs/src/genux/contracts.ts',
        'docs/src/genux/policy.ts',
        'docs/src/react/genux/GenUXSurface.tsx',
      ],
    },
  ];
}

const sectionLabels: Record<string, string> = documentationRules.sectionLabels;
export const componentSectionItems = documentationRules.componentSections.map(id => ({
  id,
  label: sectionLabels[id] ?? id,
}));

// The article footer names the package release from package.json, major and minor only.
export const releaseVersion = packageManifest.version.split('.').slice(0, 2).join('.');

/** Previous and next follow the visible catalog order of the sidebar and the catalog page. */
export function catalogNeighbors(slug: string) {
  const position = catalogOrder.findIndex(item => item.slug === slug);
  return {
    previous: position > 0 ? catalogOrder.at(position - 1) : undefined,
    next: position >= 0 ? catalogOrder.at(position + 1) : undefined,
  };
}

// Four tabs group the eight sections without moving them; docs-page.ts applies them after load
// and every section stays readable without JavaScript.
export const componentTabGroups = [
  { id: 'overview', label: 'Overview', sections: ['usage', 'accessibility', 'notes'] },
  { id: 'examples', label: 'Examples', sections: ['examples'] },
  { id: 'api', label: 'API', sections: ['api'] },
  { id: 'integration', label: 'Integration', sections: ['code', 'astro', 'resources'] },
];
