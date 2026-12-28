import { useEffect, useId, useRef, useState } from 'react';
import htmlDecisions from '../../data/typography-decisions/html.json';
import {
  typographyFamilies,
  typographyGroups,
  typographyProducts,
  typographyReport,
  typographyRoles,
  typographyScreen,
  typographyStyle,
  type TypographyDecisions,
  type TypographyFamily,
  type TypographyProduct,
} from '../../data/typography-decisions';
import GenUXButton from '../GenUXButton';
import GenUXProvider from '../GenUXProvider';
import GenUXSegmented from '../GenUXSegmented';
import GenUXTabs from '../GenUXTabs';
import { useI18n } from '../useI18n';
import TypographyScreenPreview, { typographyCss } from './TypographyScreenPreview';

// The base layer renders with the page; the other product types load when they are chosen.
const loaders: Record<TypographyProduct, () => Promise<TypographyDecisions>> = {
  html: async () => htmlDecisions,
  admin: async () => (await import('../../data/typography-decisions/admin.json')).default,
  marketing: async () => (await import('../../data/typography-decisions/marketing.json')).default,
  ecommerce: async () => (await import('../../data/typography-decisions/ecommerce.json')).default,
  bi: async () => (await import('../../data/typography-decisions/bi.json')).default,
  ai: async () => (await import('../../data/typography-decisions/ai.json')).default,
};

type DownloadScope = 'screen' | 'family' | 'product';

function saveJson(name: string, value: unknown) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' }),
  );
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function Workspace() {
  const { t, locale } = useI18n();
  const id = useId();
  const [choice, setChoice] = useState<TypographyProduct>('html');
  const [loaded, setLoaded] = useState<{ product: TypographyProduct; data: TypographyDecisions }>({
    product: 'html',
    data: htmlDecisions,
  });
  const [failed, setFailed] = useState(false);
  const [notice, setNotice] = useState('');
  const [family, setFamily] = useState<TypographyFamily>('mobile');
  const [width, setWidth] = useState(320);
  const request = useRef(0);
  useEffect(() => () => void request.current++, []);

  const chooseProduct = async (next: TypographyProduct) => {
    const current = ++request.current;
    setChoice(next);
    setFailed(false);
    setNotice('');
    try {
      const data = await loaders[next]();
      if (current === request.current) setLoaded({ product: next, data });
    } catch {
      if (current === request.current) setFailed(true);
    }
  };
  const chooseFamily = (next: TypographyFamily) => {
    setFamily(next);
    setWidth(typographyFamilies.find(item => item.id === next)!.screens[0]![2]);
    setNotice('');
  };

  const { product, data } = loaded;
  const busy = choice !== product;
  const screens = typographyFamilies.find(item => item.id === family)!.screens;
  const screen = typographyScreen(family, width);
  const approved = Boolean(data.screens[screen.key]);
  const number = (value: number) => value.toLocaleString(locale);
  const groups = typographyGroups
    .map(group => ({
      ...group,
      roles: typographyRoles.filter(
        role => role.group === group.id && data.screens[screen.key]?.[role.id],
      ),
    }))
    .filter(group => group.roles.length);

  const download = (scope: DownloadScope) => {
    const at = new Date().toISOString();
    try {
      if (scope === 'product')
        saveJson(
          `genux-typography-${product}.json`,
          typographyFamilies
            .map(item => typographyReport(data, product, item.id, at))
            .filter(report => report.contexts[product]!.devices.length),
        );
      else
        saveJson(
          `genux-typography-${product}-${family}${scope === 'screen' ? `-${width}` : ''}.json`,
          typographyReport(data, product, family, at, scope === 'screen' ? width : undefined),
        );
      setNotice('The JSON download was prepared.');
    } catch {
      setNotice('The JSON download could not be prepared.');
    }
  };

  // A failed tab never shows the values of the product that was open before it.
  const content = failed ? (
    <div role="alert">
      <p>{t('The decisions could not be loaded.')}</p>
      <GenUXButton text={t('Try again')} onClick={() => void chooseProduct(choice)} />
    </div>
  ) : (
    <div className="typography-lab-content" aria-busy={busy}>
      <div className="typography-controls">
        <div>
          <span id={`${id}-family`}>{t('Device group')}</span>
          <GenUXSegmented<TypographyFamily>
            aria-labelledby={`${id}-family`}
            value={family}
            options={typographyFamilies.map(item => ({ value: item.id, label: t(item.label) }))}
            onChange={chooseFamily}
          />
        </div>
        <div>
          <span id={`${id}-screen`}>{t('Screen width')}</span>
          <GenUXSegmented<number>
            aria-labelledby={`${id}-screen`}
            value={width}
            options={screens.map(item => ({ value: item[2], label: String(item[2]) }))}
            onChange={next => {
              setWidth(next);
              setNotice('');
            }}
          />
        </div>
      </div>
      {!approved ? (
        <p role="status">{t('No decision has been approved for this screen yet.')}</p>
      ) : (
        <>
          <TypographyScreenPreview
            decisions={data}
            product={product}
            family={family}
            screen={screen}
          />
          <div className="typography-downloads">
            <GenUXButton
              text={t('Download this screen')}
              disabled={busy}
              onClick={() => download('screen')}
            />
            <GenUXButton
              fill="text"
              text={t('Download device group')}
              disabled={busy}
              onClick={() => download('family')}
            />
            <GenUXButton
              fill="text"
              text={t('Download product type')}
              disabled={busy}
              onClick={() => download('product')}
            />
          </div>
          <p role="status">{t(notice)}</p>
          <h3 id={`${id}-values`}>{t('Values on this screen')}</h3>
          <div className="table-scroll" tabIndex={0} role="region" aria-labelledby={`${id}-values`}>
            <table className="typography-values">
              <thead>
                <tr>
                  {['Text', 'Sample', 'Size', 'Line height', 'Weight', 'Letter spacing'].map(
                    head => (
                      <th key={head} scope="col">
                        {t(head)}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              {groups.map(group => (
                <tbody key={group.id}>
                  <tr>
                    <th colSpan={6} scope="rowgroup">
                      {t(group.label)}
                    </th>
                  </tr>
                  {group.roles.map(role => {
                    const style = typographyStyle(data, screen.key, role.id)!;
                    return (
                      <tr key={role.id}>
                        <th scope="row">{t(role.label)}</th>
                        <td>
                          <span className="typography-sample" style={typographyCss(style)}>
                            {t(role.sample)}
                          </span>
                        </td>
                        <td>{number(style.fontSizePx)} px</td>
                        <td>{number(style.lineHeight)}</td>
                        <td>{style.fontWeight}</td>
                        <td>{number(style.letterSpacingEm)} em</td>
                      </tr>
                    );
                  })}
                </tbody>
              ))}
            </table>
          </div>
          <h3 id={`${id}-sizes`}>{t('Sizes across this device group (px)')}</h3>
          <div className="table-scroll" tabIndex={0} role="region" aria-labelledby={`${id}-sizes`}>
            <table className="typography-sizes">
              <thead>
                <tr>
                  <th scope="col">{t('Text')}</th>
                  {screens.map(item => (
                    <th
                      key={item[2]}
                      scope="col"
                      data-current={item[2] === width ? '' : undefined}
                      aria-current={item[2] === width ? 'true' : undefined}
                    >
                      {item[2]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {groups
                  .flatMap(group => group.roles)
                  .map(role => (
                    <tr key={role.id}>
                      <th scope="row">{t(role.label)}</th>
                      {screens.map(item => {
                        const style = typographyStyle(data, `${family}-${item[2]}`, role.id);
                        return (
                          <td key={item[2]} data-current={item[2] === width ? '' : undefined}>
                            {style ? number(style.fontSizePx) : '–'}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );

  return (
    <div className="typography-lab">
      <GenUXTabs
        label={t('Product type')}
        activeKey={choice}
        onChange={key => void chooseProduct(key as TypographyProduct)}
        items={typographyProducts.map(item => ({
          key: item.id,
          label: t(item.label),
          children: item.id === choice ? content : null,
        }))}
      />
    </div>
  );
}

/** Browses the approved type decisions screen by screen and exports them for the Studio. */
export default function TypographyDecisionsDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <Workspace />
    </GenUXProvider>
  );
}
