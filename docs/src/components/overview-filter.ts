import { formatNumber, normalizeSearch, subscribeLocale, translate } from '../i18n';

/** Filters the overview cards by visible name, English name, slug and native component name. */
export function installOverviewFilter(document: Document): void {
  const search = document.querySelector<HTMLElement>('[data-overview-search]');
  const input = search?.querySelector('input');
  const status = search?.querySelector('[data-overview-status]');
  if (!search || !input || !status) return;
  const filter = () => {
    const term = normalizeSearch(input.value);
    let total = 0;
    for (const group of document.querySelectorAll<HTMLElement>('[data-overview-group]')) {
      let visible = 0;
      for (const item of group.querySelectorAll<HTMLElement>('[data-overview-item]')) {
        const names = `${item.dataset.overviewItem} ${item.textContent}`;
        item.hidden = !normalizeSearch(names).includes(term);
        if (!item.hidden) visible++;
      }
      group.hidden = visible === 0;
      group.querySelector('[data-overview-count]')!.textContent = formatNumber(visible);
      total += visible;
    }
    status.textContent =
      total === 0
        ? translate('No results found.')
        : translate('{count} components', { count: formatNumber(total) });
  };
  input.addEventListener('input', filter);
  subscribeLocale(filter);
  // Capture: a hidden group must be visible before the Contents link moves focus to it.
  document.addEventListener(
    'click',
    event => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#category-"]');
      if (!link || !document.querySelector<HTMLElement>(link.hash)?.hidden) return;
      input.value = '';
      filter();
    },
    { capture: true },
  );
  search.hidden = false;
  filter();
}
