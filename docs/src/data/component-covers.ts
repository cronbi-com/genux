/** Small drawings for the components overview, one per catalog slug on a 160 by 96 canvas. The class
    names carry the paint roles of components-overview.css, so every drawing follows the theme. */
const box = (x: number, y: number, w: number, h: number, role = 'plate', r = 3) =>
  `<rect class="${role}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const dot = (x: number, y: number, r: number, role = 'main') =>
  `<circle class="${role}" cx="${x}" cy="${y}" r="${r}"/>`;
const path = (d: string, role = 'stroke') => `<path class="${role}" d="${d}"/>`;
/** A line of text. */
const text = (x: number, y: number, w: number, role = 'text') => box(x, y, w, 4, role, 2);
const each = <T>(values: readonly T[], draw: (value: T, index: number) => string) =>
  values.map(draw).join('');
const check = (x: number, y: number, role = 'stroke-on') => path(`M${x - 4} ${y}l3 3 5-6`, role);
const chevron = (x: number, y: number) => path(`M${x - 3} ${y - 2}l3 4 3-4`);
/** An open field with a caret mark on the right. */
const field = (y: number, w = 104) =>
  box(80 - w / 2, y, w, 20, 'edge') + text(88 - w / 2, y + 8, w / 2.5);
const axes = path('M28 14v66h106');
const node = (x: number, y: number, w = 30, role = 'edge') =>
  box(x, y, w, 16, role) + text(x + 6, y + 6, w - 12, role === 'main' ? 'on' : 'text');
const picture = (x: number, y: number, w: number, h: number) =>
  box(x, y, w, h, 'tint') +
  dot(x + w * 0.72, y + h * 0.3, h * 0.11) +
  path(
    `M${x + 4} ${y + h - 4}l${w * 0.3} ${-h * 0.45} ${w * 0.22} ${h * 0.25} ${w * 0.14} ${-h * 0.14} ${w * 0.34 - 8} ${h * 0.34}z`,
    'main',
  );
const windowFrame = box(24, 12, 112, 72, 'edge');
/** A ring slice around x and y; the angles are degrees clockwise from the top. */
const slice = (
  x: number,
  y: number,
  r: number,
  hole: number,
  a: number,
  b: number,
  role: string,
) => {
  const at = (radius: number, angle: number) => {
    const turn = (angle * Math.PI) / 180;
    return `${(x + radius * Math.sin(turn)).toFixed(1)} ${(y - radius * Math.cos(turn)).toFixed(1)}`;
  };
  const large = b - a > 180 ? 1 : 0;
  return path(
    `M${at(r, a)}A${r} ${r} 0 ${large} 1 ${at(r, b)}L${at(hole, b)}A${hole} ${hole} 0 ${large} 0 ${at(hole, a)}z`,
    role,
  );
};
/** A closed ring in two halves: one arc cannot end where it starts. */
const ring = (x: number, y: number, r: number, hole: number) =>
  slice(x, y, r, hole, 0, 180, 'plate') + slice(x, y, r, hole, 180, 360, 'plate');

export const componentCovers: Readonly<Record<string, string>> = {
  // Actions
  button:
    box(52, 14, 56, 18, 'main') +
    text(66, 21, 28, 'on') +
    box(52, 39, 56, 18, 'edge') +
    text(66, 46, 28) +
    box(52, 64, 56, 18, 'edge-main') +
    text(66, 71, 28, 'main'),
  fab:
    windowFrame +
    text(34, 24, 50) +
    text(34, 34, 36) +
    dot(116, 64, 13) +
    path('M116 58v12M110 64h12', 'stroke-on'),

  // Data entry
  input: field(24) + box(28, 54, 104, 20, 'edge-main') + path('M37 59v10', 'stroke-main'),
  autocomplete:
    field(14) +
    box(28, 38, 104, 44, 'edge') +
    box(31, 41, 98, 12, 'tint') +
    text(36, 45, 50, 'main') +
    text(36, 59, 62) +
    text(36, 71, 40),
  cascader:
    box(20, 20, 60, 56, 'edge') +
    box(80, 20, 60, 56, 'edge') +
    box(23, 25, 54, 12, 'tint') +
    text(28, 29, 28, 'main') +
    text(28, 45, 32) +
    text(28, 60, 24) +
    path('M69 28l3 3-3 3') +
    text(88, 29, 34) +
    text(88, 45, 26) +
    text(88, 60, 38),
  select:
    field(14) +
    chevron(122, 24) +
    box(28, 38, 104, 44, 'edge') +
    text(36, 45, 44) +
    box(31, 53, 98, 14, 'tint') +
    text(36, 58, 54, 'main') +
    text(36, 73, 34),
  checkbox: each(
    [18, 41, 64],
    (y, i) =>
      (i < 2 ? box(44, y, 14, 14, 'main') + check(51, y + 7) : box(44, y, 14, 14, 'edge')) +
      text(66, y + 5, [50, 38, 46][i]!),
  ),
  radio: each(
    [25, 48, 71],
    (y, i) =>
      (i === 0 ? dot(51, y, 7) + dot(51, y, 3, 'on') : dot(51, y, 7, 'edge')) +
      text(66, y - 2, [50, 38, 46][i]!),
  ),
  switch:
    box(56, 22, 48, 22, 'main', 11) +
    dot(93, 33, 8, 'on') +
    box(56, 54, 48, 22, 'plate', 11) +
    dot(67, 65, 8, 'edge'),
  slider:
    box(28, 34, 104, 5, 'plate') +
    box(28, 34, 66, 5, 'main') +
    dot(94, 36.5, 8, 'edge-main') +
    box(28, 62, 104, 5, 'plate') +
    box(52, 62, 44, 5, 'main') +
    dot(52, 64.5, 8, 'edge-main') +
    dot(96, 64.5, 8, 'edge-main'),
  form:
    text(32, 10, 28) +
    box(32, 18, 96, 14, 'edge') +
    text(32, 40, 36) +
    box(32, 48, 96, 14, 'edge') +
    box(32, 71, 40, 15, 'main') +
    text(42, 77, 20, 'on'),
  'date-time':
    box(36, 12, 88, 74, 'edge') +
    box(36, 12, 88, 14, 'plate') +
    text(64, 17, 32) +
    each([0, 1, 2, 3], row =>
      each([0, 1, 2, 3, 4, 5], col =>
        row === 1 && col === 3
          ? box(82, 45, 12, 12, 'main') + dot(88, 51, 2, 'on')
          : dot(46 + col * 14, 37 + row * 14, 2, 'text'),
      ),
    ),
  upload:
    box(30, 14, 100, 68, 'dash') +
    path('M80 54V30M70 39l10-10 10 10', 'stroke-main') +
    path('M62 52v10h36V52', 'stroke-main') +
    text(60, 71, 40),

  // Content
  accordion:
    box(28, 12, 104, 16, 'plate') +
    text(46, 18, 44) +
    chevron(37, 20) +
    text(46, 36, 72) +
    text(46, 45, 54) +
    box(28, 56, 104, 14, 'edge') +
    path('M35 60l4 3-4 3') +
    text(46, 61, 38) +
    box(28, 72, 104, 14, 'edge') +
    path('M35 76l4 3-4 3') +
    text(46, 77, 50),
  pill:
    box(28, 22, 46, 20, 'main', 10) +
    text(38, 30, 26, 'on') +
    box(82, 22, 50, 20, 'tint', 10) +
    text(92, 30, 30, 'main') +
    box(28, 54, 58, 20, 'edge', 10) +
    text(38, 62, 28) +
    path('M73 61l6 6M79 61l-6 6') +
    box(94, 54, 38, 20, 'plate', 10) +
    text(103, 62, 20),
  card:
    box(42, 10, 76, 76, 'edge') +
    picture(42, 10, 76, 36) +
    text(50, 54, 42, 'strong') +
    text(50, 64, 58) +
    text(50, 73, 36),
  typography:
    box(30, 14, 100, 68, 'plate') +
    `<text class="letters" x="38" y="64">Aa</text>` +
    text(92, 34, 30) +
    text(92, 45, 30) +
    text(92, 56, 20),
  avatar:
    dot(50, 48, 20, 'tint') +
    dot(50, 42, 7) +
    path('M37 60a13 11 0 0 1 26 0z', 'main') +
    dot(94, 48, 20) +
    text(84, 46, 20, 'on') +
    dot(126, 48, 14, 'plate') +
    text(119, 46, 14),

  // Layers
  drawer:
    windowFrame +
    box(24, 12, 112, 72, 'plate') +
    box(84, 12, 52, 72, 'edge') +
    text(92, 22, 28, 'strong') +
    text(92, 36, 34) +
    text(92, 46, 26) +
    box(92, 66, 26, 11, 'main'),

  // Navigation
  dropdown:
    box(44, 12, 72, 18, 'main') +
    text(54, 19, 34, 'on') +
    path('M102 19l3 4 3-4', 'stroke-on') +
    box(44, 35, 72, 50, 'edge') +
    text(54, 44, 40) +
    box(47, 53, 66, 14, 'tint') +
    text(54, 58, 46, 'main') +
    text(54, 73, 30),
  pagination:
    path('M27 43l-5 5 5 5') +
    each(
      [38, 60, 82, 104],
      (x, i) =>
        box(x, 39, 18, 18, i === 1 ? 'main' : 'edge') + text(x + 6, 46, 6, i === 1 ? 'on' : 'text'),
    ) +
    path('M133 43l5 5-5 5'),
  steps:
    path('M44 40h26', 'stroke-main') +
    path('M90 40h26') +
    dot(34, 40, 10, 'tint') +
    check(34, 40, 'stroke-main') +
    dot(80, 40, 10) +
    dot(80, 40, 3, 'on') +
    dot(126, 40, 10, 'edge') +
    text(22, 60, 24) +
    text(66, 60, 28, 'strong') +
    text(114, 60, 24),
  breadcrumb:
    text(22, 46, 28) +
    path('M58 43l4 5-4 5') +
    text(70, 46, 28) +
    path('M106 43l4 5-4 5') +
    text(118, 46, 22, 'main'),
  'rich-menu':
    box(34, 12, 92, 74, 'edge') +
    each(
      [20, 43, 66],
      (y, i) =>
        box(41, y, 14, 14, i === 1 ? 'main' : 'plate') +
        text(62, y + 1, [36, 44, 30][i]!, 'strong') +
        text(62, y + 9, 52),
    ),
  menu:
    box(44, 10, 72, 76, 'edge') +
    text(62, 19, 34) +
    box(44, 30, 72, 16, 'tint') +
    box(44, 30, 3, 16, 'main', 0) +
    text(62, 36, 40, 'main') +
    text(62, 53, 28) +
    text(62, 69, 36) +
    dot(54, 21, 3, 'text') +
    dot(54, 38, 3) +
    dot(54, 55, 3, 'text') +
    dot(54, 71, 3, 'text'),
  tabs:
    text(32, 22, 24, 'main') +
    text(68, 22, 24) +
    text(104, 22, 24) +
    path('M24 33h112') +
    box(28, 31, 32, 3, 'main', 0) +
    box(28, 44, 104, 36, 'plate') +
    text(38, 54, 60) +
    text(38, 65, 42),
  affix:
    windowFrame +
    box(24, 12, 112, 18, 'main') +
    text(34, 19, 36, 'on') +
    text(34, 42, 80) +
    text(34, 53, 64) +
    text(34, 64, 74) +
    path('M125 40v34M121 44l4-4 4 4'),
  anchor:
    path('M36 14v68') +
    box(35, 34, 3, 16, 'main', 0) +
    text(48, 20, 44) +
    text(48, 40, 56, 'main') +
    text(58, 57, 38) +
    text(48, 74, 48),

  // Layout
  splitter:
    windowFrame +
    box(24, 12, 44, 72, 'tint') +
    path('M68 12v72', 'stroke-main') +
    box(62, 38, 12, 20, 'main') +
    path('M66 43v10M70 43v10', 'stroke-on') +
    text(84, 28, 40) +
    text(84, 40, 30),
  masonry:
    box(30, 12, 30, 40, 'tint') +
    box(30, 56, 30, 28) +
    box(65, 12, 30, 24) +
    box(65, 40, 30, 44, 'main') +
    box(100, 12, 30, 48) +
    box(100, 64, 30, 20, 'tint'),
  layout:
    box(24, 12, 112, 16, 'main') +
    box(24, 32, 28, 36, 'tint') +
    box(56, 32, 80, 36) +
    box(24, 72, 112, 12, 'text'),
  grid: each([12, 38, 64], (y, row) => {
    const count = [1, 2, 4][row]!;
    const width = (112 - (count - 1) * 5) / count;
    return each(Array.from({ length: count }), (_, i) =>
      box(24 + i * (width + 5), y, width, 20, (i + row) % 2 ? 'main' : 'tint'),
    );
  }),
  flex:
    box(22, 26, 116, 44, 'dash') +
    box(30, 34, 22, 28, 'main') +
    box(60, 34, 40, 28, 'tint') +
    box(108, 34, 22, 28, 'main'),
  space:
    box(24, 34, 26, 28, 'main') +
    box(67, 34, 26, 28, 'main') +
    box(110, 34, 26, 28, 'main') +
    path('M53 48h11M56 45l-3 3 3 3M61 45l3 3-3 3M96 48h11M99 45l-3 3 3 3M104 45l3 3-3 3'),

  // Data workspace
  'data-table':
    box(24, 12, 112, 72, 'edge') +
    box(24, 12, 112, 16, 'plate') +
    each(
      [18, 37, 54, 71],
      (y, i) =>
        text(32, y, 20, i ? 'text' : 'strong') +
        text(70, y, 24, i ? 'text' : 'strong') +
        (i ? box(108, y - 3, 20, 10, 'tint') : text(108, y, 18, 'strong')),
    ) +
    path('M24 46h112M24 63h112'),
  'collection-views':
    box(26, 12, 20, 14, 'main') +
    box(50, 12, 20, 14, 'edge') +
    box(74, 12, 20, 14, 'edge') +
    each([26, 64, 102], x =>
      each(
        [34, 62],
        y => box(x, y, 32, 22, 'edge') + text(x + 5, y + 6, 20, 'strong') + text(x + 5, y + 13, 14),
      ),
    ),
  'record-details':
    box(34, 10, 92, 76, 'edge') +
    dot(50, 27, 9, 'tint') +
    text(66, 21, 40, 'strong') +
    text(66, 30, 26) +
    path('M34 44h92') +
    each([51, 63, 75], y => text(42, y, 24) + text(78, y, 38, 'strong')),
  'record-forms':
    box(30, 10, 100, 76, 'edge') +
    text(38, 18, 34, 'strong') +
    box(38, 28, 38, 14) +
    box(84, 28, 38, 14) +
    box(38, 48, 84, 14) +
    box(92, 69, 30, 11, 'main') +
    box(56, 69, 30, 11, 'edge'),
  'record-workspace':
    windowFrame +
    path('M66 12v72') +
    each([20, 36, 52, 68], (y, i) =>
      i === 1 ? box(27, 32, 36, 13, 'tint') + text(32, 36, 24, 'main') : text(32, y, 26),
    ) +
    text(76, 22, 34, 'strong') +
    box(76, 34, 50, 14) +
    box(76, 53, 50, 14) +
    box(100, 72, 26, 8, 'main'),

  // Feedback
  toast: box(36, 34, 88, 28, 'edge') + dot(52, 48, 8) + check(52, 48) + text(68, 46, 44),
  alert:
    box(24, 26, 112, 44, 'tint') +
    dot(42, 42, 8) +
    path('M42 38v5M42 46v.5', 'stroke-on') +
    text(58, 38, 46, 'strong') +
    text(58, 50, 66) +
    text(58, 59, 40),
  notification:
    box(44, 16, 92, 48, 'edge') +
    dot(60, 32, 8, 'tint') +
    path('M56 35h8M57 35v-4a3 3 0 0 1 6 0v4', 'stroke-main') +
    text(76, 28, 36, 'strong') +
    text(76, 39, 48) +
    text(76, 48, 34) +
    path('M124 24l5 5M129 24l-5 5') +
    box(52, 70, 76, 5, 'plate'),
  modal:
    box(18, 8, 124, 80, 'plate') +
    box(38, 20, 84, 56, 'edge') +
    text(46, 29, 34, 'strong') +
    text(46, 41, 66) +
    text(46, 50, 48) +
    box(90, 60, 24, 10, 'main') +
    box(62, 60, 24, 10, 'edge'),
  popconfirm:
    box(34, 12, 92, 46, 'edge') +
    path('M74 57.500l6 7 6-7', 'edge') +
    dot(46, 25, 5) +
    text(56, 23, 52, 'strong') +
    box(94, 40, 24, 11, 'main') +
    box(66, 40, 24, 11, 'edge') +
    box(58, 68, 44, 16, 'plate') +
    text(68, 74, 24),
  'empty-state':
    path('M52 50l10-24h36l10 24v18H52z', 'edge') +
    path('M52 50h17l4 8h14l4-8h17v18H52z', 'tint') +
    text(58, 78, 44),

  // AI interfaces and conversation
  bubble:
    dot(30, 28, 8, 'plate') +
    box(44, 16, 62, 26) +
    text(52, 24, 44) +
    text(52, 32, 28) +
    box(62, 52, 54, 26, 'main') +
    text(70, 60, 38, 'on') +
    text(70, 68, 24, 'on') +
    dot(130, 66, 8, 'tint'),
  sources:
    text(28, 16, 44, 'strong') +
    each(
      [30, 49, 68],
      (y, i) =>
        box(28, y, 104, 15, 'edge') +
        dot(38, y + 7.5, 4, i ? 'text' : 'main') +
        text(48, y + 5.5, [58, 44, 66][i]!),
    ),
  'thought-chain':
    path('M44 22v52') +
    each(
      [22, 48, 74],
      (y, i) =>
        (i < 2 ? dot(44, y, 8) + check(44, y) : dot(44, y, 8, 'edge-main')) +
        text(62, y - 5, [44, 36, 48][i]!, 'strong') +
        text(62, y + 3, 58),
    ),
  'x-provider':
    box(24, 10, 112, 76, 'dash') +
    box(36, 22, 40, 24) +
    text(43, 32, 24) +
    box(84, 22, 40, 24, 'main') +
    text(92, 32, 24, 'on') +
    box(36, 54, 88, 20, 'edge') +
    text(44, 62, 34) +
    dot(114, 64, 5),
  welcome:
    box(24, 22, 112, 52, 'tint') +
    dot(48, 48, 14) +
    path('M42 50a7 6 0 0 0 12 0M43 44v1M53 44v1', 'stroke-on') +
    text(72, 38, 44, 'strong') +
    text(72, 49, 54) +
    text(72, 58, 38),
  prompts:
    text(28, 14, 48, 'strong') +
    each(
      [
        [28, 28],
        [83, 28],
        [28, 58],
        [83, 58],
      ] as const,
      ([x, y], i) =>
        box(x, y, 49, 24, i ? 'edge' : 'tint') +
        dot(x + 9, y + 12, 4, i ? 'text' : 'main') +
        text(x + 18, y + 10, 24),
    ),
  think:
    dot(38, 24, 9, 'tint') +
    dot(38, 24, 3) +
    text(54, 22, 44, 'strong') +
    chevron(110, 24) +
    path('M38 40v42') +
    text(54, 44, 74) +
    text(54, 56, 60) +
    text(54, 68, 68),

  // Data display
  timeline:
    path('M50 18v60') +
    each(
      [18, 48, 78],
      (y, i) =>
        dot(50, y, 5, i ? 'edge-main' : 'main') +
        text(66, y - 5, [42, 54, 36][i]!, 'strong') +
        text(66, y + 3, 28),
    ),
  calendar:
    box(32, 14, 96, 72, 'edge') +
    box(32, 14, 96, 14, 'main') +
    path('M52 9v9M108 9v9') +
    each([0, 1, 2], row =>
      each([0, 1, 2, 3, 4], col =>
        box(38 + col * 17.5, 34 + row * 17, 13, 12, row === 1 && col === 2 ? 'main' : 'plate', 2),
      ),
    ),
  'qr-code':
    box(46, 14, 68, 68, 'edge') +
    each(
      [
        [53, 21],
        [89, 21],
        [53, 57],
      ] as const,
      ([x, y]) =>
        box(x, y, 18, 18, 'main', 2) +
        box(x + 4, y + 4, 10, 10, 'on', 1) +
        box(x + 6.5, y + 6.5, 5, 5, 'main', 1),
    ) +
    each(
      [
        [76, 22],
        [81, 30],
        [76, 38],
        [54, 45],
        [64, 48],
        [74, 47],
        [84, 45],
        [94, 48],
        [102, 44],
        [76, 57],
        [83, 64],
        [76, 71],
        [91, 58],
        [100, 62],
        [92, 70],
        [102, 72],
      ] as const,
      ([x, y]) => box(x, y, 5, 5, 'strong', 0),
    ),
  descriptions:
    box(24, 16, 112, 64, 'edge') +
    box(24, 16, 34, 64, 'plate') +
    path('M24 37h112M24 59h112') +
    each([25, 46, 68], (y, i) => text(31, y, 20) + text(68, y, [48, 36, 56][i]!, 'strong')),
  statistic:
    text(30, 22, 36) +
    `<text class="figure" x="29" y="58">8,846</text>` +
    path('M106 58l10-14 7 6 11-18M127 32h7v7', 'stroke-main') +
    text(30, 70, 50),
  image: picture(36, 14, 88, 68),
  media: box(30, 10, 100, 64, 'edge') + picture(35, 15, 90, 54) + text(54, 81, 52),
  'content-patterns':
    dot(38, 24, 9, 'tint') +
    text(54, 18, 42, 'strong') +
    text(54, 27, 28) +
    text(29, 44, 102) +
    text(29, 54, 84) +
    box(29, 68, 32, 13, 'main') +
    box(67, 68, 32, 13, 'edge'),
  carousel:
    box(14, 24, 20, 40, 'plate') +
    picture(40, 16, 80, 56) +
    box(126, 24, 20, 40, 'plate') +
    dot(70, 83, 2.5, 'text') +
    dot(80, 83, 2.5) +
    dot(90, 83, 2.5, 'text'),
  chart:
    axes +
    each(
      [
        [38, 30],
        [56, 46],
        [74, 24],
        [92, 54],
        [110, 38],
      ] as const,
      ([x, h], i) => box(x, 80 - h, 12, h, i === 3 ? 'main' : 'tint', 1),
    ),
  line:
    axes +
    path('M36 66l20-18 20 8 22-28 26-8', 'stroke-main') +
    each(
      [
        [36, 66],
        [56, 48],
        [76, 56],
        [98, 28],
        [124, 20],
      ] as const,
      ([x, y]) => dot(x, y, 3),
    ),
  area:
    path('M29 66l22-20 22 8 24-26 34-8v59H29z', 'tint') +
    axes +
    path('M29 66l22-20 22 8 24-26 34-8', 'stroke-main'),
  bar:
    axes +
    each([20, 35, 50, 65], (y, i) =>
      box(29, y, [84, 60, 98, 42][i]!, 9, i % 2 ? 'tint' : 'main', 1),
    ),
  'dual-axes':
    path('M28 14v66h104V14') +
    each(
      [
        [38, 28],
        [58, 42],
        [78, 34],
        [98, 52],
      ] as const,
      ([x, h]) => box(x, 80 - h, 14, h, 'tint', 1),
    ) +
    path('M38 40l24-14 22 10 32-18', 'stroke-main'),
  tiny:
    text(26, 24, 26) +
    path('M64 32l12-10 10 5 14-14 12 8 14-9', 'stroke-main') +
    text(26, 48, 20) +
    each([12, 8, 16, 10, 18, 14], (h, i) => box(66 + i * 10, 58 - h, 6, h, 'main', 1)) +
    text(26, 73, 30) +
    box(66, 72, 60, 6) +
    box(66, 72, 38, 6, 'main'),
  scatter:
    axes +
    each(
      [
        [42, 64],
        [54, 54],
        [60, 66],
        [72, 44],
        [84, 50],
        [92, 34],
        [104, 40],
        [112, 24],
        [124, 30],
      ] as const,
      ([x, y], i) => dot(x, y, 4, i % 3 === 1 ? 'edge-main' : 'main'),
    ),
  histogram:
    axes +
    each([10, 22, 40, 56, 48, 28, 14], (h, i) =>
      box(32 + i * 14, 80 - h, 13, h, h > 45 ? 'main' : 'tint', 0),
    ),
  stock:
    axes +
    each(
      [
        [40, 40, 22],
        [56, 30, 26],
        [72, 36, 18],
        [88, 24, 24],
        [104, 30, 16],
        [120, 18, 22],
      ] as const,
      ([x, y, h], i) =>
        path(`M${x} ${y - 7}v${h + 14}`) + box(x - 4, y, 8, h, i % 2 ? 'main' : 'edge-main', 0),
    ),
  box:
    axes +
    each(
      [
        [50, 30, 26],
        [80, 22, 34],
        [110, 38, 22],
      ] as const,
      ([x, y, h], i) =>
        path(`M${x} ${y - 9}v${h + 18}M${x - 5} ${y - 9}h10M${x - 5} ${y + h + 9}h10`) +
        box(x - 9, y, 18, h, i === 1 ? 'main' : 'tint', 1) +
        path(`M${x - 9} ${y + h / 2}h18`, i === 1 ? 'stroke-on' : 'stroke-main'),
    ),
  violin:
    axes +
    each(
      [50, 80, 110],
      (x, i) =>
        path(
          `M${x} 18c2 12 ${[12, 6, 10][i]} 16 ${[11, 13, 8][i]} 30s-9 14-${[11, 13, 8][i]} 26c-2-12-${[12, 14, 9][i]}-12-${[11, 13, 8][i]}-26S${x - 2} 30 ${x} 18z`,
          i === 1 ? 'main' : 'tint',
        ) + dot(x, 48, 2.5, i === 1 ? 'on' : 'main'),
    ),
  listy: each(
    [12, 32, 52, 72],
    (y, i) =>
      box(28, y, 104, 16, i === 1 ? 'tint' : 'edge') +
      text(36, y + 6, [50, 62, 40, 56][i]!, i === 1 ? 'main' : 'text') +
      dot(122, y + 8, 3, i === 1 ? 'main' : 'plate'),
  ),
  badge:
    box(34, 32, 34, 34, 'plate', 6) +
    dot(68, 32, 10) +
    text(63, 30, 10, 'on') +
    box(94, 32, 34, 34, 'plate', 6) +
    dot(128, 32, 5),

  // Diagrams
  'flow-graph':
    path('M46 48h14M92 40l18-14M92 56l18 14') +
    node(16, 40) +
    node(61, 40, 32, 'main') +
    node(112, 16, 32) +
    node(112, 64, 32),
  'flow-direction-graph':
    path('M44 34C70 34 78 28 106 28', 'flow-wide') +
    path('M44 48C70 48 80 68 106 68', 'flow') +
    box(16, 24, 28, 34, 'main') +
    text(23, 39, 14, 'on') +
    node(108, 20, 34) +
    node(108, 60, 34),
  'organization-chart':
    path('M80 28v12M36 56V40h88v16M80 40v16') +
    node(62, 12, 36, 'main') +
    node(20, 56, 32) +
    node(64, 56, 32) +
    node(108, 56, 32),
  'indented-tree':
    path('M36 26v44M36 41h12M36 70h12') +
    node(28, 10, 46, 'main') +
    node(48, 33, 50) +
    node(48, 62, 42),
  'mind-map':
    path(
      'M66 48C52 48 54 22 44 22M66 48C52 48 54 74 44 74M94 48c14 0 12-26 22-26M94 48c14 0 12 26 22 26',
    ) +
    node(62, 40, 36, 'main') +
    node(14, 14) +
    node(14, 66) +
    node(116, 14) +
    node(116, 66),
  'network-graph':
    path('M80 46L44 24M80 46l38-26M80 46L50 74M80 46l42 26M44 24L50 74M118 20l4 52') +
    dot(80, 46, 12) +
    each(
      [
        [44, 24],
        [118, 20],
        [50, 74],
        [122, 72],
      ] as const,
      ([x, y]) => dot(x, y, 8, 'edge-main'),
    ),
  dendrogram:
    path(
      'M30 48h20M50 26v44M50 26h26M50 70h26M76 16v20M76 16h26M76 36h26M76 60v20M76 60h26M76 80h26',
    ) +
    dot(28, 48, 6) +
    each([16, 36, 60, 80], y => dot(104, y, 4, 'edge-main') + text(114, y - 2, 22)),
  fishbone:
    path('M18 48h98', 'stroke-main') +
    path('M40 20l16 28M74 20l16 28M40 76l16-28M74 76l16-28M34 34h14M68 34h14M34 62h14M68 62h14') +
    box(116, 38, 28, 20, 'main') +
    text(123, 46, 14, 'on'),

  // Trees, pickers and chat input
  tree:
    path('M41 26v46M41 38h11M41 72h11M57 44v12M57 56h11') +
    box(35, 12, 12, 12, 'main') +
    text(53, 16, 48, 'strong') +
    box(51, 32, 12, 12, 'tint') +
    text(69, 36, 44) +
    box(67, 50, 60, 12, 'tint') +
    text(73, 54, 40, 'main') +
    box(51, 66, 12, 12, 'plate') +
    text(69, 70, 36),
  'tree-select':
    field(10) +
    chevron(122, 20) +
    box(28, 34, 104, 52, 'edge') +
    chevron(38, 44) +
    text(47, 42, 44, 'strong') +
    box(45, 51, 84, 13, 'tint') +
    text(52, 56, 48, 'main') +
    text(52, 72, 36),
  divider:
    text(30, 16, 100) +
    text(30, 26, 72) +
    path('M24 48h36M100 48h36') +
    text(67, 46, 26, 'main') +
    text(30, 66, 100) +
    text(30, 76, 58),
  transfer:
    each(
      [18, 94],
      (x, side) =>
        box(x, 14, 48, 68, 'edge') +
        box(x, 14, 48, 13, 'plate') +
        text(x + 7, 19, 22) +
        each([33, 48, 63], (y, i) =>
          i < 2 || side === 0
            ? box(x + 6, y, 9, 9, i === side ? 'main' : 'edge', 2) + text(x + 20, y + 3, 20)
            : '',
        ),
    ) +
    box(72, 30, 16, 16, 'main') +
    path('M78 34l4 4-4 4', 'stroke-on') +
    box(72, 50, 16, 16, 'edge') +
    path('M82 54l-4 4 4 4'),
  mentions:
    box(28, 10, 104, 30, 'edge') +
    text(36, 18, 34) +
    box(74, 15, 40, 11, 'tint') +
    text(79, 18, 30, 'main') +
    text(36, 30, 24) +
    box(56, 44, 76, 42, 'edge') +
    box(59, 47, 70, 17, 'tint') +
    dot(69, 55.5, 5) +
    text(80, 54, 38, 'main') +
    dot(69, 75, 5, 'text') +
    text(80, 73, 30),
  rate: each([28, 54, 80, 106, 132], (x, i) =>
    path(
      `M${x} 36l3.500 7.500 8 1-6 5.500 1.600 8-7.100-4-7.100 4 1.600-8-6-5.500 8-1z`,
      i < 3 ? 'main' : 'plate',
    ),
  ),
  'color-picker':
    box(34, 10, 92, 76, 'edge') +
    box(41, 17, 78, 34, 'tint') +
    path('M41 51l78-34v31a3 3 0 0 1-3 3z', 'main') +
    dot(92, 30, 5, 'edge') +
    box(41, 58, 58, 6, 'plate') +
    box(41, 58, 34, 6, 'main') +
    dot(75, 61, 5, 'edge-main') +
    box(105, 57, 14, 21, 'main') +
    text(41, 73, 44),
  watermark:
    windowFrame +
    each(
      [
        [38, 38],
        [78, 38],
        [118, 38],
        [38, 70],
        [78, 70],
        [118, 70],
      ] as const,
      ([x, y]) => path(`M${x - 7} ${y}l18-12`, 'flow'),
    ) +
    text(34, 22, 54, 'strong') +
    text(34, 48, 84) +
    text(34, 58, 62),
  sender:
    box(20, 24, 120, 48, 'edge-main') +
    path('M29 33v9', 'stroke-main') +
    text(34, 36, 56) +
    dot(33, 60, 6, 'plate') +
    dot(49, 60, 6, 'plate') +
    dot(126, 58, 9) +
    path('M126 62v-8M122.500 57.500l3.500-3.500 3.500 3.500', 'stroke-on'),
  suggestion:
    box(24, 10, 82, 46, 'edge') +
    box(27, 13, 76, 13, 'tint') +
    text(33, 18, 42, 'main') +
    text(33, 32, 54) +
    text(33, 44, 34) +
    box(24, 62, 112, 22, 'edge') +
    path('M33 78l5-10', 'stroke-main') +
    text(44, 71, 24) +
    dot(125, 73, 6),
  folder:
    windowFrame +
    path('M70 12v72') +
    path('M31 22h7l3 3h9v9H31z', 'main') +
    text(54, 27, 11) +
    path('M37 40v32M37 49h5M37 65h5') +
    text(46, 47, 18) +
    text(46, 63, 14) +
    text(79, 22, 30, 'strong') +
    text(79, 36, 46) +
    text(84, 47, 34, 'main') +
    text(84, 58, 40) +
    text(79, 69, 24),
  'system-notification':
    box(16, 12, 104, 66, 'edge') +
    box(16, 12, 104, 11, 'plate') +
    dot(23, 17.5, 2, 'text') +
    dot(30, 17.5, 2, 'text') +
    box(66, 38, 80, 36, 'edge-main') +
    box(73, 46, 18, 18, 'main') +
    path('M78 58h8M79 58v-3a3 3 0 0 1 6 0v3', 'stroke-on') +
    text(98, 47, 36, 'strong') +
    text(98, 57, 40),

  // More charts
  funnel:
    path('M30 14h100l-14 20H44z', 'main') +
    path('M46 37h68l-12 20H58z', 'tint') +
    path('M60 60h40l-9 20H69z', 'main'),
  waterfall:
    axes +
    path('M52 50h6M72 34h6M92 42h6M112 26h6') +
    box(36, 50, 16, 30, 'main', 1) +
    box(56, 34, 16, 16, 'tint', 1) +
    box(76, 34, 16, 8, 'text', 1) +
    box(96, 26, 16, 16, 'tint', 1) +
    box(116, 26, 16, 54, 'main', 1),
  bullet: each(
    [16, 41, 66],
    (y, i) =>
      box(24, y, 112, 15, 'plate', 1) +
      box(24, y, [78, 64, 90][i]!, 15, 'tint', 1) +
      box(24, y + 5, [60, 74, 48][i]!, 5, 'main', 1) +
      box([88, 66, 104][i]!, y + 1, 3, 13, 'strong', 0),
  ),
  'bidirectional-bar':
    each([14, 32, 50, 68], (y, i) => {
      const left = [44, 30, 52, 22][i]!;
      return (
        box(79 - left, y, left, 12, 'main', 1) + box(81, y, [30, 48, 38, 26][i]!, 12, 'tint', 1)
      );
    }) + path('M80 8v80'),
  treemap:
    box(24, 12, 52, 72, 'main') +
    text(31, 20, 24, 'on') +
    box(79, 12, 57, 38, 'tint') +
    text(86, 20, 24, 'main') +
    box(79, 53, 32, 31) +
    box(114, 53, 22, 14, 'tint') +
    box(114, 70, 22, 14),
  sunburst:
    path('M80 8a40 40 0 0 1 40 40H80z', 'tint') +
    path('M80 88a40 40 0 0 1-40-40h40z', 'tint') +
    path('M120 48a40 40 0 0 1-40 40V48z', 'plate') +
    path('M80 22a26 26 0 0 1 0 52z', 'main') +
    path('M80 74a26 26 0 0 1 0-52z', 'text') +
    path('M80 8v80M40 48h80', 'edge') +
    dot(80, 48, 12, 'edge'),
  'circle-packing':
    dot(80, 48, 40, 'plate') +
    dot(66, 40, 21, 'tint') +
    dot(59, 37, 9) +
    dot(76, 45, 7) +
    dot(101, 58, 14, 'tint') +
    dot(101, 58, 7) +
    dot(99, 30, 8, 'text') +
    dot(72, 74, 8, 'text'),
  sankey:
    path('M30 27C80 27 80 27 130 27', 'flow-wide') +
    path('M30 39C80 39 80 62 130 62', 'flow') +
    path('M30 70C80 70 80 71 130 71', 'flow-wide') +
    box(24, 18, 7, 26, 'main', 1) +
    box(24, 60, 7, 20, 'main', 1) +
    box(129, 18, 7, 18, 'main', 1) +
    box(129, 57, 7, 23, 'main', 1),
  venn:
    dot(62, 48, 32, 'tint') +
    dot(98, 48, 32, 'plate') +
    path('M80 21.500a32 32 0 0 1 0 53 32 32 0 0 1 0-53z', 'main') +
    text(40, 46, 18, 'main') +
    text(103, 46, 18),
  'word-cloud':
    box(46, 40, 68, 13, 'main', 4) +
    box(32, 26, 40, 9, 'text', 4) +
    box(78, 24, 48, 10, 'tint', 4) +
    box(56, 13, 34, 7, 'text', 3) +
    box(24, 44, 17, 6, 'tint', 3) +
    box(119, 42, 19, 7, 'text', 3) +
    box(34, 59, 50, 9, 'tint', 4) +
    box(90, 58, 34, 8, 'strong', 4) +
    box(58, 74, 44, 7, 'text', 3),

  // Hints, status and page level feedback
  tooltip:
    box(36, 18, 88, 26, 'strong', 4) +
    path('M74 44h12l-6 7z', 'strong') +
    text(46, 29, 68, 'on') +
    box(56, 58, 48, 20, 'edge') +
    text(66, 66, 28),
  popover:
    box(28, 10, 104, 48, 'edge', 4) +
    text(38, 19, 40, 'strong') +
    text(38, 30, 76) +
    box(94, 40, 28, 11, 'main') +
    path('M74 58l6 6 6-6') +
    box(56, 68, 48, 18, 'tint') +
    text(66, 75, 28, 'main'),
  spin: ring(80, 48, 28, 22) + slice(80, 48, 28, 22, 0, 110, 'main'),
  skeleton:
    dot(42, 32, 12, 'plate') +
    box(62, 22, 48, 7, 'plate') +
    box(62, 35, 74, 7, 'plate') +
    box(30, 54, 106, 9, 'plate') +
    box(30, 70, 72, 9, 'plate'),
  progress:
    text(28, 20, 40) +
    box(28, 31, 104, 8, 'plate', 4) +
    box(28, 31, 68, 8, 'main', 4) +
    text(28, 54, 30) +
    box(28, 65, 104, 8, 'plate', 4) +
    box(28, 65, 36, 8, 'main', 4),
  result:
    dot(80, 28, 15) +
    path('M73 28l5 5 9-10', 'stroke-on') +
    text(52, 52, 56, 'strong') +
    text(44, 62, 72) +
    box(62, 73, 36, 12, 'tint'),
  app:
    windowFrame +
    path('M24 26h112') +
    dot(31, 19, 2, 'text') +
    dot(38, 19, 2, 'text') +
    box(56, 32, 48, 12, 'tint') +
    dot(63, 38, 3) +
    text(70, 36, 26, 'main') +
    text(34, 54, 60) +
    text(34, 64, 84) +
    text(34, 74, 44),
  tour:
    text(24, 16, 40) +
    box(24, 28, 40, 18, 'edge-main') +
    text(32, 35, 24, 'main') +
    path('M64 37h10') +
    box(74, 24, 62, 56, 'edge', 4) +
    text(82, 33, 30, 'strong') +
    text(82, 43, 44) +
    each([0, 1, 2], i => dot(84 + i * 8, 69, 2.5, i ? 'plate' : 'main')) +
    box(110, 63, 20, 12, 'main'),
  'border-beam':
    box(28, 18, 104, 60, 'edge', 6) +
    path('M76 18h50a6 6 0 0 1 6 6v26', 'stroke-main') +
    dot(132, 50, 3.5) +
    text(42, 34, 44, 'strong') +
    text(42, 46, 70) +
    text(42, 58, 52),

  // AI conversation
  'file-card':
    box(24, 28, 112, 40, 'edge', 4) +
    path('M34 35h12l7 7v19H34z', 'tint') +
    path('M46 35l7 7h-7z', 'main') +
    text(64, 41, 50, 'strong') +
    text(64, 52, 32),
  actions:
    box(24, 16, 112, 38, 'plate', 4) +
    text(34, 26, 84) +
    text(34, 38, 58) +
    each([24, 46, 68], (x, i) => box(x, 62, 18, 18, i ? 'edge' : 'tint')) +
    path('M29 71l3 3 5-6', 'stroke-main') +
    path('M51 71h8M55 67v8') +
    path('M73 71h8'),
  attachments:
    box(24, 14, 112, 40, 'dash', 4) +
    path('M80 44V25M73 32l7-7 7 7', 'stroke-main') +
    each([24, 82], x => box(x, 62, 54, 20, 'edge') + box(x + 6, 67, 8, 10, 'tint', 1)) +
    text(44, 70, 26) +
    text(102, 70, 26),
  'code-highlighter':
    windowFrame +
    path('M24 27h112') +
    text(32, 18, 24) +
    box(120, 16, 8, 8, 'tint', 2) +
    text(32, 36, 18, 'main') +
    text(54, 36, 34, 'strong') +
    text(42, 48, 28) +
    text(74, 48, 40, 'main') +
    text(42, 60, 48, 'strong') +
    text(32, 72, 10, 'main'),
  conversations:
    box(36, 8, 88, 80, 'edge', 4) +
    text(44, 16, 26) +
    box(40, 26, 80, 16, 'tint') +
    text(47, 32, 50, 'main') +
    text(47, 50, 58) +
    text(47, 62, 40) +
    text(47, 74, 52),

  // Round charts
  pie:
    slice(80, 48, 38, 0, 0, 150, 'main') +
    slice(80, 48, 38, 0, 150, 250, 'tint') +
    slice(80, 48, 38, 0, 250, 315, 'text') +
    slice(80, 48, 38, 0, 315, 360, 'plate'),
  gauge:
    slice(80, 66, 46, 34, -90, 90, 'plate') +
    slice(80, 66, 46, 34, -90, 35, 'main') +
    path('M80 66l15-22') +
    dot(80, 66, 5, 'strong') +
    text(64, 80, 32),
  heatmap: each([0, 1, 2, 3], row =>
    each([0, 1, 2, 3, 4, 5], column =>
      box(
        26 + column * 18,
        13 + row * 18,
        16,
        16,
        ['plate', 'tint', 'main'][
          [0, 1, 1, 2, 1, 0, 1, 2, 2, 1, 0, 0, 0, 1, 2, 2, 1, 1, 1, 0, 1, 1, 2, 0][
            row * 6 + column
          ]!
        ]!,
        1,
      ),
    ),
  ),
  radar:
    path('M80 8l38 28-15 45H57L42 36z', 'edge') +
    path('M80 28l19 14-7 22H68l-7-22z') +
    path('M80 48V8M80 48l38-12M80 48l23 33M80 48L57 81M80 48L42 36') +
    path('M80 16l24 24-9 29-31-5-10-24z', 'tint') +
    path('M80 16l24 24-9 29-31-5-10-24z', 'stroke-main'),
  'radial-bar': each(
    [38, 28, 18],
    (r, i) => ring(80, 48, r, r - 7) + slice(80, 48, r, r - 7, 0, [270, 200, 130][i]!, 'main'),
  ),
  rose: each([40, 32, 24, 36, 20, 28], (r, i) =>
    slice(80, 48, r, 6, i * 60 + 1, i * 60 + 59, ['main', 'tint', 'text'][i % 3]!),
  ),
  liquid:
    dot(80, 48, 38, 'edge') +
    path('M46.500 50c11-8 22-8 33.500 0s22.500 8 33.500 0a33.500 33.500 0 0 1-67 0z', 'main') +
    text(68, 32, 24, 'strong'),
  price: text(48, 30, 30) + box(48, 42, 64, 14, 'main') + text(48, 64, 44),
  'masked-value':
    box(30, 34, 62, 28, 'edge') +
    each([42, 52, 62, 72, 82], x => dot(x, 48, 3, 'strong')) +
    box(100, 34, 32, 28, 'main') +
    text(107, 46, 18, 'on'),
  'rank-badge':
    path('M54 68c-12-8-14-24-8-42M106 68c12-8 14-24 8-42', 'stroke-main') +
    box(64, 34, 32, 26, 'main') +
    text(72, 45, 16, 'on') +
    text(58, 72, 44),
  'social-proof':
    box(30, 34, 100, 28, 'tint', 14) +
    dot(46, 48, 6) +
    text(60, 46, 54, 'strong') +
    dot(72, 74, 2) +
    dot(80, 74, 2, 'text') +
    dot(88, 74, 2, 'text'),
  'trust-badge':
    path('M50 24l18 7v14c0 14-8 22-18 27-10-5-18-13-18-27V31z', 'main') +
    path('M42 47l6 6 10-12', 'stroke-on') +
    text(80, 38, 48, 'strong') +
    text(80, 52, 34),
  'sla-indicator':
    dot(80, 40, 24, 'edge') +
    path('M80 26v14l9 6', 'stroke-main') +
    box(36, 74, 88, 6, 'plate') +
    box(36, 74, 58, 6, 'main'),
  'sms-meter':
    box(36, 14, 88, 44, 'edge') +
    text(44, 24, 62) +
    text(44, 36, 48) +
    box(36, 68, 40, 12, 'main') +
    text(84, 72, 36),
  'incoterm-timeline':
    path('M30 30h100') +
    each([30, 63, 97, 130], (x, i) => dot(x, 30, 7, i < 3 ? 'main' : 'edge')) +
    box(30, 54, 67, 6, 'main') +
    box(97, 54, 33, 6, 'plate') +
    box(30, 72, 33, 6, 'main') +
    box(63, 72, 67, 6, 'plate'),
  'social-login': each(
    [16, 40, 64],
    (y, i) =>
      box(34, y, 92, 17, i === 0 ? 'edge-main' : 'edge') +
      dot(46, y + 8.5, 4, i === 0 ? 'main' : 'strong') +
      text(60, y + 6.5, 50),
  ),
  'commerce-card':
    box(24, 26, 112, 44, 'edge') +
    box(32, 34, 28, 28, 'main') +
    text(68, 34, 24) +
    text(68, 44, 56, 'strong') +
    text(68, 54, 36),
  reviews:
    text(24, 24, 20, 'strong') +
    each([22, 32, 42], (y, i) => box(60, y, 76, 5, 'edge') + box(60, y, 60 - i * 20, 5, 'main')) +
    dot(30, 66, 6) +
    text(42, 60, 40, 'strong') +
    text(42, 70, 90),
  'search-preview':
    box(24, 22, 112, 52, 'edge') +
    text(34, 32, 44) +
    text(34, 42, 80, 'main') +
    text(34, 54, 92) +
    text(34, 62, 70),
  'share-preview':
    box(36, 12, 88, 72, 'edge') +
    picture(36, 12, 88, 44) +
    text(44, 62, 30) +
    text(44, 72, 64, 'strong'),
  'notification-preview':
    each([24, 52, 80], (x, i) => text(x, 18, 20, i ? 'text' : 'main')) +
    box(24, 30, 112, 50, 'edge') +
    text(34, 42, 60, 'strong') +
    text(34, 54, 88) +
    text(34, 64, 70),
  'layout-picker':
    box(24, 22, 52, 52, 'edge') +
    box(30, 28, 40, 18, 'main') +
    box(30, 50, 18, 18) +
    box(52, 50, 18, 18) +
    box(84, 22, 52, 52, 'edge') +
    box(90, 28, 18, 40) +
    box(112, 28, 18, 18) +
    box(112, 50, 18, 18),
  'icon-picker':
    field(18) +
    each([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], i =>
      box(28 + (i % 5) * 22, 46 + Math.floor(i / 5) * 20, 16, 14, i === 6 ? 'main' : 'edge'),
    ),
  'command-search':
    windowFrame +
    field(20, 92) +
    text(34, 46, 24) +
    box(32, 54, 96, 10, 'main') +
    text(38, 57, 44, 'on') +
    text(38, 72, 56),
  'account-switcher':
    box(24, 16, 88, 20, 'edge') +
    dot(36, 26, 5) +
    text(46, 24, 40, 'strong') +
    chevron(102, 26) +
    box(24, 42, 88, 36, 'edge') +
    dot(36, 52, 4, 'text') +
    text(46, 50, 44) +
    dot(36, 67, 4, 'text') +
    text(46, 65, 36),
  'region-selector':
    windowFrame +
    each([20, 38], y => box(34, y, 92, 12, 'edge') + text(40, y + 4, 40)) +
    box(34, 56, 92, 12, 'edge') +
    text(40, 60, 24) +
    box(98, 72, 28, 8, 'main'),
  'consent-banner':
    box(20, 44, 120, 38, 'edge') +
    text(28, 50, 60, 'strong') +
    text(28, 58, 90) +
    box(28, 68, 32, 9, 'main') +
    box(64, 68, 32, 9, 'main') +
    box(100, 68, 32, 9, 'edge'),
  'read-consent':
    windowFrame +
    each([22, 32, 42, 52], (y, i) => text(34, y, i === 3 ? 50 : 84)) +
    box(126, 22, 4, 30, 'edge') +
    box(126, 38, 4, 14, 'main') +
    box(84, 66, 44, 11, 'main'),
  'connection-bar':
    windowFrame +
    each([22, 32, 42], y => text(34, y, 80)) +
    box(28, 58, 104, 20, 'edge') +
    dot(38, 68, 4) +
    text(47, 66, 36, 'strong') +
    box(100, 62, 26, 12, 'main'),
  'bottom-bar':
    box(52, 8, 56, 80, 'edge') +
    each([20, 30, 40], y => text(60, y, 36)) +
    box(52, 68, 56, 20, 'main') +
    each([62, 74, 86, 98], (x, i) => dot(x, 76, 3, i ? 'text' : 'on')),
  'drill-menu':
    box(48, 8, 64, 80, 'edge') +
    text(56, 16, 34, 'strong') +
    each([32, 46, 60, 74], y => text(56, y, 32) + path(`M100 ${y - 1}l3 3-3 3`)),
  'mega-menu':
    each([24, 56, 88], (x, i) => text(x, 14, 22, i ? 'text' : 'main')) +
    box(24, 26, 112, 56, 'edge') +
    each([34, 46, 58, 70], (y, i) => text(30, y, 24, i ? 'text' : 'strong')) +
    each([66, 90, 114], x => box(x, 34, 16, 16) + text(x, 56, 16)),
  'price-tiers': each(
    [24, 62, 100],
    (x, i) =>
      box(x, 26, 34, 44, i === 1 ? 'main' : 'edge') +
      text(x + 6, 36, 20, i === 1 ? 'on' : 'text') +
      text(x + 6, 50 + i * 4, 22 - i * 4, i === 1 ? 'on' : 'strong'),
  ),
  'order-panel':
    box(40, 8, 80, 80, 'edge') +
    text(50, 18, 36, 'strong') +
    box(50, 30, 60, 10) +
    box(50, 46, 28, 10) +
    text(84, 49, 22) +
    box(50, 66, 60, 13, 'main') +
    text(66, 70, 28, 'on'),
  'cart-group':
    box(20, 12, 120, 72, 'edge') +
    box(28, 20, 8, 8, 'main') +
    text(42, 22, 44, 'strong') +
    each(
      [38, 62],
      y =>
        box(28, y + 3, 8, 8) +
        box(42, y, 16, 14, 'main') +
        text(64, y + 1, 34) +
        text(64, y + 9, 22) +
        text(116, y + 5, 16, 'strong'),
    ),
  'filter-panel':
    box(20, 8, 52, 80, 'edge') +
    text(26, 16, 26, 'strong') +
    each([28, 38, 48], (y, i) => box(26, y, 6, 6, i ? 'plate' : 'main') + text(36, y + 1, 26)) +
    text(26, 62, 20, 'strong') +
    box(26, 74, 40, 3) +
    dot(36, 75, 4) +
    dot(56, 75, 4) +
    each([84, 112], x => box(x, 14, 22, 28, 'edge') + box(x, 50, 22, 28, 'edge')),
  'question-list':
    each(
      [14, 34],
      y => box(24, y, 112, 16, 'edge') + text(32, y + 6, 62, 'strong') + chevron(126, y + 8),
    ) +
    box(24, 54, 112, 26, 'edge') +
    text(32, 60, 48) +
    box(98, 66, 32, 10, 'main'),
  'variable-list': each(
    [14, 36, 58],
    (y, i) =>
      box(24, y, 112, 18, 'edge') +
      text(32, y + 7, 40, 'strong') +
      box(100, y + 4, 28, 10, i ? 'plate' : 'main'),
  ),
  'variant-wizard':
    each([32, 64, 96, 128], (x, i) => dot(x, 18, 5, i < 3 ? 'main' : 'plate')) +
    each(
      [0, 1, 2, 3, 4, 5],
      i =>
        box(28 + (i % 3) * 36, 36 + Math.floor(i / 3) * 22, 32, 16, 'edge') +
        text(33 + (i % 3) * 36, 42 + Math.floor(i / 3) * 22, 20),
    ),
  'scan-input':
    field(18) +
    each([32, 37, 44, 49, 58, 63, 70, 79, 84, 93, 98, 107, 114, 121], (x, i) =>
      box(x, 44, i % 3 ? 2 : 4, 30, i % 5 ? 'strong' : 'main', 0),
    ),
  'csv-import': each(
    [18, 38, 58],
    (y, i) =>
      box(24, y, 40, 14, 'edge') +
      text(30, y + 5, 26) +
      path(`M68 ${y + 7}h20`, i === 1 ? 'stroke-main' : 'stroke') +
      box(92, y, 44, 14, i === 1 ? 'main' : 'edge') +
      text(98, y + 5, 26, i === 1 ? 'on' : 'text'),
  ),
};
