import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  typographyFonts,
  typographyRoles,
  typographyStyle,
  type TypographyDecisions,
  type TypographyFamily,
  type TypographyProduct,
  type TypographyStyle,
} from '../../data/typography-decisions';
import { useI18n } from '../useI18n';

type Line = readonly [role: string, text?: string];
interface Scene {
  nav: readonly Line[];
  intro: readonly Line[];
  form: readonly Line[];
  heading: string;
  cards: readonly (readonly Line[])[];
  closing: readonly Line[];
}

const table: readonly Line[] = [['tcaption'], ['th'], ['td'], ['td', '#100481 · 890 ₺']];
/** One small screen per product type. Lines without text show the role's own sample. */
const scenes: Record<TypographyProduct, Scene> = {
  html: {
    nav: [['link', 'Overview'], ['link', 'Guides'], ['link']],
    intro: [['h1'], ['paragraph'], ['long']],
    form: [['label'], ['input'], ['button']],
    heading: 'Section heading',
    cards: [
      [['h3'], ['body'], ['small']],
      [['h4'], ['dt'], ['dd']],
      [['h5'], ['li'], ['code']],
    ],
    closing: table,
  },
  admin: {
    nav: [['nav'], ['nav', 'Customers'], ['nav', 'Reports']],
    intro: [['breadcrumb'], ['h1', 'Orders'], ['notification']],
    form: [['label'], ['input'], ['helper'], ['button']],
    heading: 'Recent orders',
    cards: [
      [['kpiLabel'], ['kpi'], ['caption', 'Compared with yesterday']],
      [
        ['kpiLabel', 'New customers'],
        ['kpi', '128'],
        ['caption', 'Compared with yesterday'],
      ],
      [
        ['kpiLabel', 'Returns'],
        ['kpi', '3'],
        ['badge', 'Needs attention'],
      ],
    ],
    closing: table,
  },
  marketing: {
    nav: [
      ['nav', 'Product'],
      ['nav', 'Pricing'],
      ['nav', 'Contact'],
    ],
    intro: [['overline'], ['display'], ['lead']],
    form: [['cta', 'Start for free'], ['link']],
    heading: 'Why GenUX?',
    cards: [
      [['h3', 'Consistent tokens'], ['body']],
      [['stat'], ['body', 'less time spent on repeated screens']],
      [
        ['h3', 'Is there a free plan?'],
        ['body', 'Yes, for teams of up to three people.'],
      ],
    ],
    closing: [['quote'], ['legal'], ['footer']],
  },
  ecommerce: {
    nav: [
      ['nav', 'Lighting'],
      ['nav', 'Furniture'],
      ['nav', 'Orders'],
    ],
    intro: [['breadcrumb'], ['productDetail'], ['price'], ['oldprice'], ['shipping']],
    form: [['cta'], ['helper', 'Free returns within 14 days.']],
    heading: 'Similar products',
    cards: [
      [['productTitle'], ['price'], ['shipping']],
      [['productTitle', 'Floor lamp, matte black'], ['price', '2.190 ₺'], ['badge']],
      [['productTitle', 'Wall light, opal glass'], ['price', '740 ₺'], ['shipping']],
    ],
    closing: [['categoryTitle'], ['rating'], ['legal']],
  },
  bi: {
    nav: [
      ['nav', 'Overview'],
      ['nav', 'Revenue'],
      ['nav', 'Reports'],
    ],
    intro: [['breadcrumb', 'Reports › Revenue'], ['h1', 'Monthly revenue'], ['lead']],
    form: [['label', 'Date range'], ['filterChip'], ['button', 'Export report']],
    heading: 'Performance by region',
    cards: [
      [['kpiLabel'], ['kpi'], ['delta']],
      [
        ['kpiLabel', 'New customers'],
        ['kpi', '128'],
        ['delta', '▲ 4.1% from last month'],
      ],
      [['chartTitle'], ['dataLabel'], ['chartLegend'], ['axis']],
    ],
    closing: table,
  },
  ai: {
    nav: [
      ['nav', 'Chats'],
      ['nav', 'Sources'],
      ['nav', 'Settings'],
    ],
    intro: [['h1', 'Sales summary'], ['chatMeta'], ['chatMessage'], ['citation'], ['toolStep']],
    form: [['label', 'Ask a question'], ['promptInput'], ['button', 'Send']],
    heading: 'Suggestions',
    cards: [
      [['suggestion'], ['caption', 'Uses the sales table']],
      [
        ['suggestion', 'Compare two regions'],
        ['caption', 'Uses the sales table'],
      ],
      [['decisionTitle'], ['button', 'Open draft']],
    ],
    closing: [['h3', 'Sources'], ['body'], ['small']],
  },
};
const fieldRoles = new Set(['input', 'promptInput']);
const actionRoles = new Set(['button', 'cta']);
const chipRoles = new Set(['badge', 'filterChip', 'suggestion', 'citation']);

/** CSS for one approved style; colors follow the site theme through two custom properties. */
export function typographyCss(style: TypographyStyle): CSSProperties {
  return {
    '--type-light': style.color.light,
    '--type-dark': style.color.dark,
    fontFamily: typographyFonts[style.fontFamily],
    fontSize: `${style.fontSizePx}px`,
    fontWeight: style.fontWeight,
    fontStyle: style.fontStyle,
    lineHeight: style.lineHeight,
    letterSpacing: `${style.letterSpacingEm}em`,
    wordSpacing: `${style.wordSpacingEm}em`,
    textTransform: style.textTransform,
    textDecorationLine: style.textDecoration,
    fontVariantNumeric: style.numeric,
    textAlign: style.textAlign,
    textWrap: style.textWrap,
    maxInlineSize: style.maxWidthCh ? `${style.maxWidthCh}ch` : undefined,
    marginBlock: `${style.spaceBeforeEm}em ${style.spaceAfterEm}em`,
  } as CSSProperties;
}

/** The chosen screen at its real CSS width, scaled down as a whole to fit the page. */
export default function TypographyScreenPreview({
  decisions,
  product,
  family,
  screen,
}: {
  decisions: TypographyDecisions;
  product: TypographyProduct;
  family: TypographyFamily;
  screen: { key: string; width: number; height: number };
}) {
  const { t } = useI18n();
  const frame = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(0);
  useEffect(() => {
    const node = frame.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setAvailable(entry!.contentRect.width));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const scale = available ? Math.min(1, available / screen.width) : 0;
  const scene = scenes[product];
  const line = ([role, text]: Line, index: number) => {
    const style = typographyStyle(decisions, screen.key, role);
    if (!style) return null;
    const sample = text ?? typographyRoles.find(item => item.id === role)!.sample;
    const kind = fieldRoles.has(role)
      ? 'field'
      : actionRoles.has(role)
        ? 'action'
        : chipRoles.has(role)
          ? 'chip'
          : undefined;
    return (
      <p key={index} data-type-role={role} data-type-kind={kind} style={typographyCss(style)}>
        {t(sample)}
      </p>
    );
  };
  return (
    <div ref={frame} className="typography-frame">
      <div
        className="typography-frame-fit"
        style={{ inlineSize: screen.width * scale, blockSize: screen.height * scale }}
      >
        <div
          className="typography-screen"
          role="group"
          tabIndex={0}
          aria-label={t('Screen preview, {width} × {height} px', {
            width: screen.width,
            height: screen.height,
          })}
          data-type-family={family}
          style={{
            inlineSize: screen.width,
            blockSize: screen.height,
            transform: `scale(${scale})`,
          }}
        >
          <div className="typography-screen-nav">{scene.nav.map(line)}</div>
          <div className="typography-screen-intro">
            <div>{scene.intro.map(line)}</div>
            <div>{scene.form.map(line)}</div>
          </div>
          {line(['h2', scene.heading], 0)}
          <div className="typography-screen-cards">
            {scene.cards.map((card, index) => (
              <div key={index}>{card.map(line)}</div>
            ))}
          </div>
          <div>{scene.closing.map(line)}</div>
        </div>
      </div>
    </div>
  );
}
