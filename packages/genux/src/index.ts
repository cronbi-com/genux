// Base entry: GenUX Ant Design controls re-exported from the canonical docs/src sources. GenUX and
// Ant Design X surfaces stay behind the ./genux entry; styles are imported via ./styles.
export * from '../../../docs/src/react/GenUXProvider';
export { default as GenUXProvider } from '../../../docs/src/react/GenUXProvider';
// GenUXAppearance, GenUXAppearanceContext and useGenUXAppearance already come from GenUXProvider.
export { genuxLength } from '../../../docs/src/react/GenUXAppearance';
export * from '../../../docs/src/react/GenUXSizeProfile';
export * from '../../../docs/src/react/GenUXPortalScope';
export { default as GenUXPortalScope } from '../../../docs/src/react/GenUXPortalScope';

export * from '../../../docs/src/react/GenUXIcon';
export { default as GenUXIcon } from '../../../docs/src/react/GenUXIcon';
export * from '../../../docs/src/react/GenUXIconList';
export { default as GenUXIconList } from '../../../docs/src/react/GenUXIconList';
export { default as GenUXClearIcon } from '../../../docs/src/react/GenUXClearIcon';

// IconLibrary already comes from GenUXIcon.
export type {
  Palette,
  Tone,
  ButtonDepth,
  GenUXButtonProps,
} from '../../../docs/src/react/GenUXButton';
export { buttonStates, default as GenUXButton } from '../../../docs/src/react/GenUXButton';
export * from '../../../docs/src/react/GenUXButtonGroup';
export { default as GenUXButtonGroup } from '../../../docs/src/react/GenUXButtonGroup';
export * from '../../../docs/src/react/GenUXIconButton';
export { default as GenUXIconButton } from '../../../docs/src/react/GenUXIconButton';
export * from '../../../docs/src/react/GenUXLayeredButton';
export { default as GenUXLayeredButton } from '../../../docs/src/react/GenUXLayeredButton';
export * from '../../../docs/src/react/GenUXSlotButton';
export { default as GenUXSlotButton } from '../../../docs/src/react/GenUXSlotButton';
export * from '../../../docs/src/react/GenUXSegmented';
export { default as GenUXSegmented } from '../../../docs/src/react/GenUXSegmented';

export * from '../../../docs/src/react/GenUXInputFrame';
export { default as GenUXInputFrame } from '../../../docs/src/react/GenUXInputFrame';
export * from '../../../docs/src/react/GenUXInput';
export { default as GenUXInput } from '../../../docs/src/react/GenUXInput';
export * from '../../../docs/src/react/GenUXInputNumber';
export { default as GenUXInputNumber } from '../../../docs/src/react/GenUXInputNumber';
export * from '../../../docs/src/react/GenUXAutoComplete';
export { default as GenUXAutoComplete } from '../../../docs/src/react/GenUXAutoComplete';
export * from '../../../docs/src/react/GenUXCascader';
export { default as GenUXCascader } from '../../../docs/src/react/GenUXCascader';
export * from '../../../docs/src/react/GenUXDateTime';
export { default as GenUXDateTime } from '../../../docs/src/react/GenUXDateTime';
// Selection controls are the Ant Design components; GenUXProvider tokens and the shared styles own
// their paint, focus and 32/40/48 sizing. The GenUXSelectionVariants catalog demo stays docs-only.
export { Checkbox as GenUXCheckbox, Radio as GenUXRadio, Switch as GenUXSwitch } from 'antd';
export type {
  CheckboxProps as GenUXCheckboxProps,
  RadioProps as GenUXRadioProps,
  SwitchProps as GenUXSwitchProps,
} from 'antd';
export * from '../../../docs/src/react/GenUXSlider';
export { default as GenUXSlider } from '../../../docs/src/react/GenUXSlider';
export * from '../../../docs/src/react/GenUXUpload';
export { default as GenUXUpload } from '../../../docs/src/react/GenUXUpload';

export * from '../../../docs/src/react/GenUXDropdown';
export { default as GenUXDropdown } from '../../../docs/src/react/GenUXDropdown';
export * from '../../../docs/src/react/GenUXRichMenu';
export { default as GenUXRichMenu } from '../../../docs/src/react/GenUXRichMenu';
export * from '../../../docs/src/react/GenUXBreadcrumb';
export { default as GenUXBreadcrumb } from '../../../docs/src/react/GenUXBreadcrumb';
export * from '../../../docs/src/react/GenUXPagination';
export { default as GenUXPagination } from '../../../docs/src/react/GenUXPagination';
export * from '../../../docs/src/react/GenUXSteps';
export { default as GenUXSteps } from '../../../docs/src/react/GenUXSteps';

export * from '../../../docs/src/react/GenUXBadge';
export { default as GenUXBadge } from '../../../docs/src/react/GenUXBadge';
// GenUXPillColorScope already comes from GenUXPill.
export * from '../../../docs/src/react/GenUXPill';
export { default as GenUXPill } from '../../../docs/src/react/GenUXPill';
export { usePillColor } from '../../../docs/src/react/GenUXPillColors';
export * from '../../../docs/src/react/GenUXTimeline';
export { default as GenUXTimeline } from '../../../docs/src/react/GenUXTimeline';
export * from '../../../docs/src/react/GenUXCalendar';
export { default as GenUXCalendar } from '../../../docs/src/react/GenUXCalendar';
export * from '../../../docs/src/react/GenUXMasonry';
export { default as GenUXMasonry } from '../../../docs/src/react/GenUXMasonry';
export * from '../../../docs/src/react/GenUXQRCode';
export { default as GenUXQRCode } from '../../../docs/src/react/GenUXQRCode';
export * from '../../../docs/src/react/GenUXDescriptions';
export { default as GenUXDescriptions } from '../../../docs/src/react/GenUXDescriptions';
export * from '../../../docs/src/react/GenUXStatistic';
export { default as GenUXStatistic } from '../../../docs/src/react/GenUXStatistic';
export * from '../../../docs/src/react/GenUXImage';
export { default as GenUXImage } from '../../../docs/src/react/GenUXImage';
export * from '../../../docs/src/react/GenUXTypography';
export { default as GenUXTypography } from '../../../docs/src/react/GenUXTypography';
export * from '../../../docs/src/react/GenUXAvatar';
export { default as GenUXAvatar } from '../../../docs/src/react/GenUXAvatar';
export * from '../../../docs/src/react/GenUXAvatarGroup';
export { default as GenUXAvatarGroup } from '../../../docs/src/react/GenUXAvatarGroup';
export * from '../../../docs/src/react/GenUXListy';
export { default as GenUXListy } from '../../../docs/src/react/GenUXListy';
export * from '../../../docs/src/react/GenUXListyItem';
export { default as GenUXListyItem } from '../../../docs/src/react/GenUXListyItem';
export * from '../../../docs/src/react/GenUXQuote';
export { default as GenUXQuote } from '../../../docs/src/react/GenUXQuote';
export * from '../../../docs/src/react/GenUXEmptyState';
export { default as GenUXEmptyState } from '../../../docs/src/react/GenUXEmptyState';

export * from '../../../docs/src/react/GenUXMediaFrame';
export { default as GenUXMediaFrame } from '../../../docs/src/react/GenUXMediaFrame';
export * from '../../../docs/src/react/GenUXCarousel';
export { default as GenUXCarousel } from '../../../docs/src/react/GenUXCarousel';
export * from '../../../docs/src/react/GenUXScreenshot';
export { default as GenUXScreenshot } from '../../../docs/src/react/GenUXScreenshot';
export * from '../../../docs/src/react/GenUXLine';
export { default as GenUXLine } from '../../../docs/src/react/GenUXLine';
export * from '../../../docs/src/react/GenUXArea';
export { default as GenUXArea } from '../../../docs/src/react/GenUXArea';
export * from '../../../docs/src/react/GenUXBar';
export { default as GenUXBar } from '../../../docs/src/react/GenUXBar';
export * from '../../../docs/src/react/GenUXDualAxes';
export { default as GenUXDualAxes } from '../../../docs/src/react/GenUXDualAxes';
export * from '../../../docs/src/react/GenUXTiny';
export { default as GenUXTiny } from '../../../docs/src/react/GenUXTiny';
export * from '../../../docs/src/react/GenUXScatter';
export { default as GenUXScatter } from '../../../docs/src/react/GenUXScatter';
export * from '../../../docs/src/react/GenUXHistogram';
export { default as GenUXHistogram } from '../../../docs/src/react/GenUXHistogram';
export * from '../../../docs/src/react/GenUXStock';
export { default as GenUXStock } from '../../../docs/src/react/GenUXStock';
export * from '../../../docs/src/react/GenUXBox';
export { default as GenUXBox } from '../../../docs/src/react/GenUXBox';
export * from '../../../docs/src/react/GenUXViolin';
export { default as GenUXViolin } from '../../../docs/src/react/GenUXViolin';
export * from '../../../docs/src/react/GenUXChart';
export { default as GenUXChart } from '../../../docs/src/react/GenUXChart';
export * from '../../../docs/src/react/GenUXSplitter';
export { default as GenUXSplitter } from '../../../docs/src/react/GenUXSplitter';

// FAB public model: explicit names avoid duplicate re-export ambiguity with the component module.
export { default as GenUXFab } from '../../../docs/src/react/GenUXFab';
export type {
  GenUXFabProps,
  FabAction,
  FabAppearance,
  FabConfig,
  FabDirection,
  FabEasing,
  FabEffect,
  FabGeometry,
  FabGeometryInput,
  FabGroup,
  FabLayout,
  FabMeasuredAction,
  FabMotion,
  FabOptions,
  FabPoint,
  FabRect,
  FabShape,
  FabSize,
  FabState,
  FabType,
} from '../../../docs/src/fab/types';
export {
  FAB_DEFAULTS,
  FAB_OPTIONS,
  actionUnavailableReason,
  normalizeFabOptions,
  resolveFabActions,
  validateFabActions,
} from '../../../docs/src/fab/options';
export { layoutFab, placeFabTrigger } from '../../../docs/src/fab/geometry';

export * from '../../../docs/src/react/GenUXLayout';
export * from '../../../docs/src/react/GenUXGrid';
export * from '../../../docs/src/react/GenUXFlex';
export { default as GenUXFlex } from '../../../docs/src/react/GenUXFlex';
export * from '../../../docs/src/react/GenUXSpace';
export { default as GenUXSpace } from '../../../docs/src/react/GenUXSpace';
export * from '../../../docs/src/react/GenUXMenu';
export { default as GenUXMenu } from '../../../docs/src/react/GenUXMenu';
export * from '../../../docs/src/react/GenUXTabs';
export { default as GenUXTabs } from '../../../docs/src/react/GenUXTabs';
export * from '../../../docs/src/react/GenUXAffix';
export { default as GenUXAffix } from '../../../docs/src/react/GenUXAffix';
export * from '../../../docs/src/react/GenUXAnchor';
export { default as GenUXAnchor } from '../../../docs/src/react/GenUXAnchor';
export * from '../../../docs/src/react/GenUXTreeData';
export * from '../../../docs/src/react/GenUXTree';
export { default as GenUXTree } from '../../../docs/src/react/GenUXTree';
export * from '../../../docs/src/react/GenUXTreeSelect';
export { default as GenUXTreeSelect } from '../../../docs/src/react/GenUXTreeSelect';
export * from '../../../docs/src/react/GenUXDivider';
export { default as GenUXDivider } from '../../../docs/src/react/GenUXDivider';
export * from '../../../docs/src/react/GenUXTransfer';
export { default as GenUXTransfer } from '../../../docs/src/react/GenUXTransfer';
export * from '../../../docs/src/react/GenUXMentions';
export { default as GenUXMentions } from '../../../docs/src/react/GenUXMentions';
export * from '../../../docs/src/react/GenUXRate';
export { default as GenUXRate } from '../../../docs/src/react/GenUXRate';
export * from '../../../docs/src/react/GenUXColorPicker';
export { default as GenUXColorPicker } from '../../../docs/src/react/GenUXColorPicker';
export * from '../../../docs/src/react/GenUXWatermark';
export { default as GenUXWatermark } from '../../../docs/src/react/GenUXWatermark';
export * from '../../../docs/src/react/ChartShare';
export * from '../../../docs/src/react/GenUXFunnel';
export { default as GenUXFunnel } from '../../../docs/src/react/GenUXFunnel';
export * from '../../../docs/src/react/GenUXWaterfall';
export { default as GenUXWaterfall } from '../../../docs/src/react/GenUXWaterfall';
export * from '../../../docs/src/react/GenUXBullet';
export { default as GenUXBullet } from '../../../docs/src/react/GenUXBullet';
export * from '../../../docs/src/react/GenUXBidirectionalBar';
export { default as GenUXBidirectionalBar } from '../../../docs/src/react/GenUXBidirectionalBar';
export * from '../../../docs/src/react/ChartNest';
export * from '../../../docs/src/react/GenUXTreemap';
export { default as GenUXTreemap } from '../../../docs/src/react/GenUXTreemap';
export * from '../../../docs/src/react/GenUXSunburst';
export { default as GenUXSunburst } from '../../../docs/src/react/GenUXSunburst';
export * from '../../../docs/src/react/GenUXCirclePacking';
export { default as GenUXCirclePacking } from '../../../docs/src/react/GenUXCirclePacking';
export * from '../../../docs/src/react/GenUXSankey';
export { default as GenUXSankey } from '../../../docs/src/react/GenUXSankey';
export * from '../../../docs/src/react/GenUXVenn';
export { default as GenUXVenn } from '../../../docs/src/react/GenUXVenn';
export * from '../../../docs/src/react/GenUXWordCloud';
export { default as GenUXWordCloud } from '../../../docs/src/react/GenUXWordCloud';

export * from '../../../docs/src/react/GenUXFeedback';
export * from '../../../docs/src/react/GenUXOverlay';

// React adaptive bindings; the pure core types live in the ./adaptive entry.
export {
  AdaptiveProvider,
  AdaptiveContext,
  useAdaptive,
  AdaptiveShell,
  AdaptiveSider,
} from '../../../docs/src/react/adaptive';
export type {
  AdaptiveContextValue,
  AdaptivePurpose,
  AdaptiveShellOptions,
  AdaptiveShellProps,
  AdaptiveSiderProps,
} from '../../../docs/src/react/adaptive';
export * from '../../../docs/src/react/GenUXTooltip';
export { default as GenUXTooltip } from '../../../docs/src/react/GenUXTooltip';
export * from '../../../docs/src/react/GenUXPopover';
export { default as GenUXPopover } from '../../../docs/src/react/GenUXPopover';
export * from '../../../docs/src/react/GenUXSpin';
export { default as GenUXSpin } from '../../../docs/src/react/GenUXSpin';
export * from '../../../docs/src/react/GenUXSkeleton';
export { default as GenUXSkeleton } from '../../../docs/src/react/GenUXSkeleton';
export * from '../../../docs/src/react/GenUXProgress';
export { default as GenUXProgress } from '../../../docs/src/react/GenUXProgress';
export * from '../../../docs/src/react/GenUXResult';
export { default as GenUXResult } from '../../../docs/src/react/GenUXResult';
export * from '../../../docs/src/react/GenUXApp';
export { default as GenUXApp } from '../../../docs/src/react/GenUXApp';
export * from '../../../docs/src/react/GenUXTour';
export { default as GenUXTour } from '../../../docs/src/react/GenUXTour';
export * from '../../../docs/src/react/GenUXBorderBeam';
export { default as GenUXBorderBeam } from '../../../docs/src/react/GenUXBorderBeam';
export * from '../../../docs/src/react/GenUXPie';
export { default as GenUXPie } from '../../../docs/src/react/GenUXPie';
export * from '../../../docs/src/react/GenUXGauge';
export { default as GenUXGauge } from '../../../docs/src/react/GenUXGauge';
export * from '../../../docs/src/react/GenUXHeatmap';
export { default as GenUXHeatmap } from '../../../docs/src/react/GenUXHeatmap';
export * from '../../../docs/src/react/GenUXRadar';
export { default as GenUXRadar } from '../../../docs/src/react/GenUXRadar';
export * from '../../../docs/src/react/GenUXRadialBar';
export { default as GenUXRadialBar } from '../../../docs/src/react/GenUXRadialBar';
export * from '../../../docs/src/react/GenUXRose';
export { default as GenUXRose } from '../../../docs/src/react/GenUXRose';
export * from '../../../docs/src/react/GenUXLiquid';
export { default as GenUXLiquid } from '../../../docs/src/react/GenUXLiquid';
