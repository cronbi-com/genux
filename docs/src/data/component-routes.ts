/** Component route contract shared by the documentation component route and the isolated preview
    registry: which React island renders each catalog slug and which component stylesheets the
    route loads, in cascade order. Pure data with no imports, so client delivery bundles can
    include it. */

export interface ComponentRoute {
  /** Island module path relative to docs/src/react, without extension. */
  readonly module: string;
  /** Island export rendered for the route; 'default' for a default export. */
  readonly exportName: string;
  /** Component-specific stylesheets in docs/src/styles, in cascade order. */
  readonly stylesheets: readonly string[];
}

// Stylesheet names are space-separated without '.css'. Routes of one component family share its
// sheets: Data workspace routes add the splitter, kit routes the workspace kit, and feedback
// routes the card surface.
const route = (module: string, exportName = 'default', stylesheets = ''): ComponentRoute => ({
  module,
  exportName,
  stylesheets: stylesheets ? stylesheets.split(' ').map(name => `${name}.css`) : [],
});

const dataEntry = 'data-entry-catalog';
const selection = `${dataEntry} genux-selection-variants`;
const feedback = 'genux-card genux-feedback';
const workspace = 'genux-card genux-splitter';
const kit = 'workspace-kit kit-forms-fixes';
const collections = `${workspace} genux-avatar workspace workspace-collections ${kit} kit-identity`;

export const componentRoutes: Readonly<Record<string, ComponentRoute>> = {
  button: route('ButtonDemo', 'WebButtonDemo', 'button-catalog'),
  input: route('InputDemo', 'WebInputDemo', dataEntry),
  select: route('SelectDemo', 'WebSelectDemo', dataEntry),
  pill: route('PillDemo', 'default', 'pill-catalog'),
  card: route('CardDemo', 'default', 'genux-card card-catalog'),
  splitter: route('SplitterDemo', 'default', 'genux-splitter splitter-catalog'),
  breadcrumb: route('BreadcrumbDemo', 'default', 'genux-breadcrumb breadcrumb-catalog'),
  pagination: route('PaginationDemo', 'default', 'genux-pagination pagination-catalog'),
  steps: route('StepsDemo', 'default', 'genux-steps steps-catalog'),
  autocomplete: route('AutoCompleteDemo', 'default', 'genux-autocomplete autocomplete-catalog'),
  cascader: route('CascaderDemo', 'default', 'genux-cascader genux-listy cascader-catalog'),
  dropdown: route('DropdownDemo', 'default', 'genux-dropdown dropdown-catalog'),
  checkbox: route('CheckboxDemo', 'WebCheckboxDemo', selection),
  radio: route('RadioDemo', 'WebRadioDemo', selection),
  switch: route('SwitchDemo', 'WebSwitchDemo', selection),
  slider: route('SliderDemo', 'default', `slider ${dataEntry}`),
  accordion: route('AccordionDemo'),
  form: route('FormDemo', 'default', dataEntry),
  drawer: route('DrawerDemo', 'default', 'genux-drawer-extensions'),
  'empty-state': route('EmptyStateDemo', 'default', 'genux-pagination kit-collections'),
  bubble: route('BubbleDemo', 'default', 'genux-conversation'),
  sources: route('SourcesDemo', 'default', 'genux-conversation'),
  'thought-chain': route('ThoughtChainDemo', 'default', 'genux-conversation'),
  timeline: route('TimelineDemo', 'default', 'genux-timeline'),
  calendar: route('CalendarDemo', 'default', 'genux-calendar'),
  masonry: route('MasonryDemo', 'default', 'genux-masonry'),
  'qr-code': route('QRCodeDemo', 'default', 'genux-qr-code'),
  descriptions: route('DescriptionsDemo', 'default', 'genux-descriptions'),
  statistic: route('StatisticDemo', 'default', 'genux-statistic'),
  image: route('ImageDemo', 'default', 'genux-media genux-feedback genux-image'),
  typography: route('TypographyDemo', 'default', 'genux-typography'),
  avatar: route('AvatarDemo', 'default', 'genux-avatar'),
  toast: route('FeedbackDemo', 'ToastDemo', feedback),
  alert: route('FeedbackDemo', 'AlertDemo', feedback),
  notification: route('FeedbackDemo', 'NotificationDemo', feedback),
  modal: route('FeedbackDemo', 'ModalDemo', feedback),
  popconfirm: route('FeedbackDemo', 'PopconfirmDemo', feedback),
  'date-time': route('DateTimeDemo', 'default', `${dataEntry} genux-date-time`),
  'data-table': route('workspace/CollectionDemo', 'DataTableDemo', collections),
  'collection-views': route('workspace/CollectionDemo', 'default', collections),
  'record-details': route(
    'workspace/RecordDetailsDemo',
    'default',
    `${workspace} workspace workspace-details ${kit}`,
  ),
  'record-forms': route(
    'workspace/RecordFormsDemo',
    'default',
    `${workspace} workspace workspace-forms ${kit}`,
  ),
  'record-workspace': route(
    'workspace/kit/ConnectedWorkspace',
    'default',
    `slider ${workspace} genux-pagination genux-avatar ${kit} workspace workspace-connected kit-collections kit-records kit-identity`,
  ),
  media: route('MediaDemo', 'default', 'genux-media genux-screenshot'),
  'content-patterns': route(
    'ContentPatternsDemo',
    'default',
    'genux-avatar genux-content-patterns',
  ),
  carousel: route('CarouselDemo', 'default', 'genux-media genux-carousel'),
  upload: route('UploadDemo', 'default', 'genux-upload'),
  'rich-menu': route('RichMenuDemo', 'default', 'genux-dropdown genux-rich-menu'),
  line: route('LineDemo', 'default', 'genux-chart genux-line'),
  area: route('AreaDemo', 'default', 'genux-chart genux-line genux-chart-variants'),
  bar: route('BarDemo', 'default', 'genux-chart genux-line genux-chart-variants'),
  'dual-axes': route('DualAxesDemo', 'default', 'genux-chart genux-line genux-chart-variants'),
  tiny: route('TinyDemo', 'default', 'genux-chart genux-line genux-chart-variants genux-card'),
  scatter: route('ScatterDemo', 'default', 'genux-chart genux-line genux-statistics'),
  histogram: route('HistogramDemo', 'default', 'genux-chart genux-line genux-statistics'),
  stock: route('StockDemo', 'default', 'genux-chart genux-line genux-statistics'),
  box: route('BoxDemo', 'default', 'genux-chart genux-line genux-statistics'),
  violin: route('ViolinDemo', 'default', 'genux-chart genux-line genux-statistics'),
  chart: route('ChartDemo', 'default', 'genux-chart'),
  listy: route('ListyDemo', 'default', 'genux-listy genux-selection-variants genux-avatar'),
  badge: route('BadgeDemo', 'default', 'genux-avatar genux-badge'),
  fab: route('FabDemo', 'default', 'genux-badge genux-fab'),
  layout: route('LayoutDemo', 'default', 'genux-avatar genux-badge genux-menu genux-layout'),
  grid: route('GridDemo', 'default', 'genux-badge genux-flex genux-grid'),
  flex: route('FlexDemo', 'default', 'genux-avatar genux-badge genux-flex'),
  space: route('SpaceDemo', 'default', 'genux-space'),
  menu: route('MenuDemo', 'default', 'genux-badge genux-menu'),
  tabs: route('TabsDemo', 'default', 'genux-badge genux-tabs'),
  affix: route('AffixDemo', 'default', 'genux-badge genux-affix'),
  anchor: route('AnchorDemo', 'default', 'genux-badge genux-affix genux-anchor'),
  'x-provider': route(
    'XProviderDemo',
    'default',
    'genux-prompts genux-space genux-think genux-welcome genux-x-provider',
  ),
  welcome: route('WelcomeDemo', 'default', 'genux-prompts genux-welcome'),
  prompts: route('PromptsDemo', 'default', 'genux-prompts'),
  think: route('ThinkDemo', 'default', 'genux-space genux-think'),
  'flow-graph': route('FlowGraphDemo', 'default', 'genux-graph'),
  'flow-direction-graph': route('FlowDirectionGraphDemo', 'default', 'genux-graph'),
  'organization-chart': route('OrganizationChartDemo', 'default', 'genux-graph'),
  'indented-tree': route('IndentedTreeDemo', 'default', 'genux-graph'),
  'mind-map': route('MindMapDemo', 'default', 'genux-graph'),
  'network-graph': route('NetworkGraphDemo', 'default', 'genux-graph'),
  dendrogram: route('DendrogramDemo', 'default', 'genux-graph'),
  fishbone: route('FishboneDemo', 'default', 'genux-graph'),
  tree: route('TreeDemo', 'default', 'genux-tree'),
  'tree-select': route('TreeSelectDemo', 'default', 'genux-tree-select'),
  divider: route('DividerDemo', 'default', 'genux-divider'),
  transfer: route('TransferDemo', 'default', 'genux-transfer'),
  mentions: route('MentionsDemo', 'default', 'genux-mentions'),
  tooltip: route('TooltipDemo', 'default', 'genux-status'),
  popover: route('PopoverDemo', 'default', 'genux-status'),
  spin: route('SpinDemo', 'default', 'genux-status'),
  skeleton: route('SkeletonDemo', 'default', 'genux-status'),
  progress: route('ProgressDemo', 'default', 'genux-status'),
  result: route('ResultDemo', 'default', 'genux-status'),
  app: route('AppDemo', 'default', 'genux-feedback genux-status'),
  tour: route('TourDemo', 'default', 'genux-status'),
  'border-beam': route('BorderBeamDemo', 'default', 'genux-status'),
  'file-card': route('FileCardDemo', 'default', 'genux-reply'),
  actions: route('ActionsDemo', 'default', 'genux-reply'),
  attachments: route('AttachmentsDemo', 'default', 'genux-reply'),
  'code-highlighter': route('CodeHighlighterDemo', 'default', 'genux-reply'),
  conversations: route('ConversationsDemo', 'default', 'genux-reply'),
  pie: route('PieDemo', 'default', 'genux-chart genux-polar'),
  gauge: route('GaugeDemo', 'default', 'genux-chart genux-polar'),
  heatmap: route('HeatmapDemo', 'default', 'genux-chart genux-polar'),
  radar: route('RadarDemo', 'default', 'genux-chart genux-polar'),
  'radial-bar': route('RadialBarDemo', 'default', 'genux-chart genux-polar'),
  rose: route('RoseDemo', 'default', 'genux-chart genux-polar'),
  liquid: route('LiquidDemo', 'default', 'genux-chart genux-polar'),
  rate: route('RateDemo', 'default', 'genux-rate'),
  'color-picker': route('ColorPickerDemo', 'default', 'genux-color-picker'),
  watermark: route('WatermarkDemo', 'default', 'genux-watermark'),
  sender: route('SenderDemo', 'default', 'genux-composer'),
  suggestion: route('SuggestionDemo', 'default', 'genux-composer'),
  folder: route('FolderDemo', 'default', 'genux-folder'),
  'system-notification': route('SystemNotificationDemo', 'default', 'genux-folder'),
  funnel: route('FunnelDemo', 'default', 'genux-chart-share'),
  waterfall: route('WaterfallDemo', 'default', 'genux-chart-share'),
  bullet: route('BulletDemo', 'default', 'genux-chart-share'),
  'bidirectional-bar': route('BidirectionalBarDemo', 'default', 'genux-chart-share'),
  treemap: route('TreemapDemo', 'default', 'genux-chart-nest'),
  sunburst: route('SunburstDemo', 'default', 'genux-chart-nest'),
  'circle-packing': route('CirclePackingDemo', 'default', 'genux-chart-nest'),
  sankey: route('SankeyDemo', 'default', 'genux-chart-relation'),
  venn: route('VennDemo', 'default', 'genux-chart-relation'),
  'word-cloud': route('WordCloudDemo', 'default', 'genux-chart-relation'),
  price: route('PriceDemo', 'default', 'genux-price'),
  'masked-value': route('MaskedValueDemo', 'default', 'genux-masked-value genux-status'),
  'rank-badge': route('RankBadgeDemo', 'default', 'genux-rank-badge'),
  'social-proof': route('SocialProofDemo', 'default', 'genux-social-proof'),
  'trust-badge': route('TrustBadgeDemo', 'default', 'genux-trust-badge'),
  'sla-indicator': route(
    'SlaIndicatorDemo',
    'default',
    'genux-statistic genux-status genux-sla-indicator',
  ),
  'sms-meter': route('SmsMeterDemo', 'default', 'genux-sms-meter'),
  'incoterm-timeline': route(
    'IncotermTimelineDemo',
    'default',
    'genux-steps genux-incoterm-timeline',
  ),
  'social-login': route('SocialLoginDemo', 'default', 'genux-social-login'),
  'commerce-card': route(
    'CommerceCardDemo',
    'default',
    'genux-card genux-price genux-commerce-card',
  ),
  reviews: route(
    'ReviewsDemo',
    'default',
    'genux-flex data-entry-catalog genux-rate genux-avatar genux-media genux-feedback genux-image genux-reviews',
  ),
  'search-preview': route(
    'SearchPreviewDemo',
    'default',
    'genux-card genux-typography genux-search-result',
  ),
  'share-preview': route(
    'SharePreviewDemo',
    'default',
    'genux-card genux-media genux-feedback genux-image genux-share-card',
  ),
  'notification-preview': route(
    'NotificationPreviewDemo',
    'default',
    'genux-card genux-feedback genux-badge genux-tabs data-entry-catalog genux-message-view',
  ),
  'layout-picker': route(
    'LayoutPickerDemo',
    'default',
    'data-entry-catalog genux-selection-variants genux-layout-picker',
  ),
  'icon-picker': route(
    'IconPickerDemo',
    'default',
    'data-entry-catalog genux-status genux-icon-picker',
  ),
  'command-search': route(
    'CommandSearchDemo',
    'default',
    'genux-flex data-entry-catalog genux-feedback genux-command-search',
  ),
  'account-switcher': route(
    'AccountSwitcherDemo',
    'default',
    'genux-dropdown genux-avatar genux-account-switcher',
  ),
  'region-selector': route(
    'RegionSelectorDemo',
    'default',
    'genux-flex data-entry-catalog genux-feedback genux-region-selector',
  ),
  'consent-banner': route(
    'ConsentBannerDemo',
    'default',
    'genux-flex data-entry-catalog genux-selection-variants genux-consent-banner',
  ),
  'read-consent': route(
    'ReadConsentDemo',
    'default',
    'data-entry-catalog genux-selection-variants genux-feedback genux-read-consent',
  ),
  'connection-bar': route(
    'ConnectionBarDemo',
    'default',
    'genux-flex genux-feedback genux-connection-bar',
  ),
  'bottom-bar': route('BottomBarDemo', 'default', 'genux-badge genux-flex genux-bottom-bar'),
  'drill-menu': route(
    'DrillMenuDemo',
    'default',
    'genux-flex genux-badge genux-menu genux-drill-menu',
  ),
  'mega-menu': route(
    'MegaMenuDemo',
    'default',
    'genux-badge genux-menu genux-status genux-mega-menu',
  ),
  'price-tiers': route(
    'PriceTiersDemo',
    'default',
    'genux-flex data-entry-catalog genux-selection-variants genux-price genux-price-tiers',
  ),
  'order-panel': route(
    'OrderPanelDemo',
    'default',
    'genux-flex data-entry-catalog genux-card genux-price genux-order-panel',
  ),
  'cart-group': route(
    'CartGroupDemo',
    'default',
    'data-entry-catalog genux-selection-variants genux-card genux-commerce-card genux-price genux-cart-group',
  ),
  'filter-panel': route(
    'FilterPanelDemo',
    'default',
    'genux-flex slider data-entry-catalog genux-selection-variants genux-tree genux-filter-panel',
  ),
  'question-list': route(
    'QuestionListDemo',
    'default',
    'data-entry-catalog genux-feedback genux-question-list',
  ),
  'variable-list': route(
    'VariableListDemo',
    'default',
    'genux-flex genux-feedback data-entry-catalog genux-variable-list',
  ),
  'variant-wizard': route(
    'VariantWizardDemo',
    'default',
    'genux-flex data-entry-catalog genux-steps genux-feedback genux-variant-wizard',
  ),
  'scan-input': route(
    'ScanInputDemo',
    'default',
    'genux-flex data-entry-catalog genux-feedback genux-scan-input',
  ),
  'csv-import': route(
    'CsvImportDemo',
    'default',
    'genux-flex data-entry-catalog genux-upload genux-steps genux-feedback genux-csv-import',
  ),
};

/** Name the island is imported under: the export, or the module's file name for a default. */
export const islandBinding = ({ module, exportName }: ComponentRoute): string =>
  exportName === 'default' ? (module.split('/').at(-1) ?? module) : exportName;

/** Every documentation component route frames its inline previews with these sheets first. */
export const sharedRouteStylesheets = ['preview-document.css', 'preview-workbench.css'] as const;

/** Component-specific stylesheets of one route in cascade order. */
export function componentStylesheets(slug: string): readonly string[] {
  const entry = componentRoutes[slug];
  if (!entry) throw new Error(`Component route '${slug}' is not registered.`);
  return entry.stylesheets;
}

/** All stylesheets of one documentation component route: shared preview sheets first. */
export function routeStylesheets(slug: string): readonly string[] {
  return [...sharedRouteStylesheets, ...componentStylesheets(slug)];
}
