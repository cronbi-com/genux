/** Allowlist of the documentation demos the isolated preview document renders. Island module,
    export and route stylesheets come from the shared component route contract; this file only
    adds the literal loaders. Loaders stay dynamic, so a browser loads only the selected demo.
    Unknown ids fail the build. */
import type { ComponentType } from 'react';
import { componentRoutes } from '../data/component-routes';

export type PreviewDemoProps = { documentation?: boolean };
type DemoModule = Record<string, unknown>;
export type PreviewEntry = {
  readonly source: string;
  readonly exportName: string;
  readonly styles: readonly string[];
  readonly load: () => Promise<DemoModule>;
};

const loaders: Readonly<Record<string, () => Promise<DemoModule>>> = {
  button: () => import('../react/ButtonDemo'),
  input: () => import('../react/InputDemo'),
  select: () => import('../react/SelectDemo'),
  pill: () => import('../react/PillDemo'),
  card: () => import('../react/CardDemo'),
  splitter: () => import('../react/SplitterDemo'),
  breadcrumb: () => import('../react/BreadcrumbDemo'),
  pagination: () => import('../react/PaginationDemo'),
  steps: () => import('../react/StepsDemo'),
  autocomplete: () => import('../react/AutoCompleteDemo'),
  cascader: () => import('../react/CascaderDemo'),
  dropdown: () => import('../react/DropdownDemo'),
  checkbox: () => import('../react/CheckboxDemo'),
  radio: () => import('../react/RadioDemo'),
  switch: () => import('../react/SwitchDemo'),
  slider: () => import('../react/SliderDemo'),
  accordion: () => import('../react/AccordionDemo'),
  form: () => import('../react/FormDemo'),
  drawer: () => import('../react/DrawerDemo'),
  'empty-state': () => import('../react/EmptyStateDemo'),
  bubble: () => import('../react/BubbleDemo'),
  sources: () => import('../react/SourcesDemo'),
  'thought-chain': () => import('../react/ThoughtChainDemo'),
  timeline: () => import('../react/TimelineDemo'),
  calendar: () => import('../react/CalendarDemo'),
  masonry: () => import('../react/MasonryDemo'),
  'qr-code': () => import('../react/QRCodeDemo'),
  descriptions: () => import('../react/DescriptionsDemo'),
  statistic: () => import('../react/StatisticDemo'),
  image: () => import('../react/ImageDemo'),
  typography: () => import('../react/TypographyDemo'),
  avatar: () => import('../react/AvatarDemo'),
  toast: () => import('../react/FeedbackDemo'),
  alert: () => import('../react/FeedbackDemo'),
  notification: () => import('../react/FeedbackDemo'),
  modal: () => import('../react/FeedbackDemo'),
  popconfirm: () => import('../react/FeedbackDemo'),
  'date-time': () => import('../react/DateTimeDemo'),
  'data-table': () => import('../react/workspace/CollectionDemo'),
  'collection-views': () => import('../react/workspace/CollectionDemo'),
  'record-details': () => import('../react/workspace/RecordDetailsDemo'),
  'record-forms': () => import('../react/workspace/RecordFormsDemo'),
  'record-workspace': () => import('../react/workspace/kit/ConnectedWorkspace'),
  media: () => import('../react/MediaDemo'),
  'content-patterns': () => import('../react/ContentPatternsDemo'),
  carousel: () => import('../react/CarouselDemo'),
  upload: () => import('../react/UploadDemo'),
  'rich-menu': () => import('../react/RichMenuDemo'),
  line: () => import('../react/LineDemo'),
  area: () => import('../react/AreaDemo'),
  bar: () => import('../react/BarDemo'),
  'dual-axes': () => import('../react/DualAxesDemo'),
  tiny: () => import('../react/TinyDemo'),
  scatter: () => import('../react/ScatterDemo'),
  histogram: () => import('../react/HistogramDemo'),
  stock: () => import('../react/StockDemo'),
  box: () => import('../react/BoxDemo'),
  violin: () => import('../react/ViolinDemo'),
  chart: () => import('../react/ChartDemo'),
  listy: () => import('../react/ListyDemo'),
  badge: () => import('../react/BadgeDemo'),
  fab: () => import('../react/FabDemo'),
  layout: () => import('../react/LayoutDemo'),
  grid: () => import('../react/GridDemo'),
  flex: () => import('../react/FlexDemo'),
  space: () => import('../react/SpaceDemo'),
  menu: () => import('../react/MenuDemo'),
  tabs: () => import('../react/TabsDemo'),
  affix: () => import('../react/AffixDemo'),
  anchor: () => import('../react/AnchorDemo'),
  'x-provider': () => import('../react/XProviderDemo'),
  welcome: () => import('../react/WelcomeDemo'),
  prompts: () => import('../react/PromptsDemo'),
  think: () => import('../react/ThinkDemo'),
  'flow-graph': () => import('../react/FlowGraphDemo'),
  'flow-direction-graph': () => import('../react/FlowDirectionGraphDemo'),
  'organization-chart': () => import('../react/OrganizationChartDemo'),
  'indented-tree': () => import('../react/IndentedTreeDemo'),
  'mind-map': () => import('../react/MindMapDemo'),
  'network-graph': () => import('../react/NetworkGraphDemo'),
  dendrogram: () => import('../react/DendrogramDemo'),
  fishbone: () => import('../react/FishboneDemo'),
  tree: () => import('../react/TreeDemo'),
  'tree-select': () => import('../react/TreeSelectDemo'),
  divider: () => import('../react/DividerDemo'),
  transfer: () => import('../react/TransferDemo'),
  mentions: () => import('../react/MentionsDemo'),
  tooltip: () => import('../react/TooltipDemo'),
  popover: () => import('../react/PopoverDemo'),
  spin: () => import('../react/SpinDemo'),
  skeleton: () => import('../react/SkeletonDemo'),
  progress: () => import('../react/ProgressDemo'),
  result: () => import('../react/ResultDemo'),
  app: () => import('../react/AppDemo'),
  tour: () => import('../react/TourDemo'),
  'border-beam': () => import('../react/BorderBeamDemo'),
  'file-card': () => import('../react/FileCardDemo'),
  actions: () => import('../react/ActionsDemo'),
  attachments: () => import('../react/AttachmentsDemo'),
  'code-highlighter': () => import('../react/CodeHighlighterDemo'),
  conversations: () => import('../react/ConversationsDemo'),
  pie: () => import('../react/PieDemo'),
  gauge: () => import('../react/GaugeDemo'),
  heatmap: () => import('../react/HeatmapDemo'),
  radar: () => import('../react/RadarDemo'),
  'radial-bar': () => import('../react/RadialBarDemo'),
  rose: () => import('../react/RoseDemo'),
  liquid: () => import('../react/LiquidDemo'),
  rate: () => import('../react/RateDemo'),
  'color-picker': () => import('../react/ColorPickerDemo'),
  watermark: () => import('../react/WatermarkDemo'),
  sender: () => import('../react/SenderDemo'),
  suggestion: () => import('../react/SuggestionDemo'),
  folder: () => import('../react/FolderDemo'),
  'system-notification': () => import('../react/SystemNotificationDemo'),
  funnel: () => import('../react/FunnelDemo'),
  waterfall: () => import('../react/WaterfallDemo'),
  bullet: () => import('../react/BulletDemo'),
  'bidirectional-bar': () => import('../react/BidirectionalBarDemo'),
  treemap: () => import('../react/TreemapDemo'),
  sunburst: () => import('../react/SunburstDemo'),
  'circle-packing': () => import('../react/CirclePackingDemo'),
  sankey: () => import('../react/SankeyDemo'),
  venn: () => import('../react/VennDemo'),
  'word-cloud': () => import('../react/WordCloudDemo'),
  price: () => import('../react/PriceDemo'),
  'masked-value': () => import('../react/MaskedValueDemo'),
  'rank-badge': () => import('../react/RankBadgeDemo'),
  'social-proof': () => import('../react/SocialProofDemo'),
  'trust-badge': () => import('../react/TrustBadgeDemo'),
  'sla-indicator': () => import('../react/SlaIndicatorDemo'),
  'sms-meter': () => import('../react/SmsMeterDemo'),
  'incoterm-timeline': () => import('../react/IncotermTimelineDemo'),
  'social-login': () => import('../react/SocialLoginDemo'),
  'commerce-card': () => import('../react/CommerceCardDemo'),
  reviews: () => import('../react/ReviewsDemo'),
  'search-preview': () => import('../react/SearchPreviewDemo'),
  'share-preview': () => import('../react/SharePreviewDemo'),
  'notification-preview': () => import('../react/NotificationPreviewDemo'),
  'layout-picker': () => import('../react/LayoutPickerDemo'),
  'icon-picker': () => import('../react/IconPickerDemo'),
  'command-search': () => import('../react/CommandSearchDemo'),
  'account-switcher': () => import('../react/AccountSwitcherDemo'),
  'region-selector': () => import('../react/RegionSelectorDemo'),
  'consent-banner': () => import('../react/ConsentBannerDemo'),
  'read-consent': () => import('../react/ReadConsentDemo'),
  'connection-bar': () => import('../react/ConnectionBarDemo'),
  'bottom-bar': () => import('../react/BottomBarDemo'),
  'drill-menu': () => import('../react/DrillMenuDemo'),
  'mega-menu': () => import('../react/MegaMenuDemo'),
  'price-tiers': () => import('../react/PriceTiersDemo'),
  'order-panel': () => import('../react/OrderPanelDemo'),
  'cart-group': () => import('../react/CartGroupDemo'),
  'filter-panel': () => import('../react/FilterPanelDemo'),
  'question-list': () => import('../react/QuestionListDemo'),
  'variable-list': () => import('../react/VariableListDemo'),
  'variant-wizard': () => import('../react/VariantWizardDemo'),
  'scan-input': () => import('../react/ScanInputDemo'),
  'csv-import': () => import('../react/CsvImportDemo'),
};

export const previewRegistry: Readonly<Record<string, PreviewEntry>> = Object.fromEntries(
  Object.entries(loaders).map(([slug, load]) => {
    const route = componentRoutes[slug];
    if (!route) throw new Error(`Preview demo '${slug}' has no component route.`);
    const { module, exportName, stylesheets } = route;
    return [
      slug,
      { source: `docs/src/react/${module}.tsx`, exportName, styles: stylesheets, load },
    ];
  }),
);

// Delivery metadata and its usage helper live in the pure delivery-contract module, so the Code
// view can use them without loading this allowlist; re-exported here for existing importers.
export {
  previewEntrySources,
  previewDeliveryPropNames,
  previewDeliveryContracts,
  previewDeliveryUsage,
} from './delivery-contract';
export type { PreviewDeliveryValues, PreviewDeliveryContract } from './delivery-contract';

/** Longest registered component slug that prefixes a literal example id. */
export function previewSlugForId(id: string): string {
  const slug = Object.keys(previewRegistry)
    .filter(candidate => id === candidate || id.startsWith(`${candidate}-`))
    .sort((a, b) => b.length - a.length)[0];
  if (!slug) throw new Error(`Preview id '${id}' matches no registered component route.`);
  return slug;
}

export async function resolvePreviewDemo(
  entry: PreviewEntry,
): Promise<ComponentType<PreviewDemoProps>> {
  const demo = (await entry.load())[entry.exportName];
  if (typeof demo !== 'function' && (typeof demo !== 'object' || demo === null))
    throw new TypeError(`${entry.source} has no ${entry.exportName} export.`);
  return demo as ComponentType<PreviewDemoProps>;
}
