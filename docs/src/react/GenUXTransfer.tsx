import { Checkbox, ConfigProvider, Transfer } from 'antd';
import { useId } from 'react';
import { normalizeSearch } from '../i18n';
import GenUXButton from './GenUXButton';
import { useI18n } from './useI18n';

export type GenUXTransferItem = {
  /** Stable key, unique across the whole list. */
  key: string;
  label: string;
  /** Optional second line; never the only carrier of meaning. */
  detail?: string;
  /** An unavailable item can be neither checked nor moved. */
  disabled?: boolean;
};

export type GenUXTransferProps = {
  /** Visible purpose of the pair of lists; it names the group. */
  label: string;
  items: readonly GenUXTransferItem[];
  /** Controlled keys on the chosen side. */
  value: readonly string[];
  onChange: (keys: readonly string[]) => void;
  availableTitle?: string;
  chosenTitle?: string;
  /** Local search over the label and the detail line, accent insensitive. */
  searchable?: boolean;
  /** One-way transfer removes the move-back action and keeps a per-item remove. */
  oneWay?: boolean;
  disabled?: boolean;
};

type Record = { key: string; title: string; description?: string; disabled?: boolean };

/**
 * Native Ant Design Transfer for moving items between an available and a chosen list. The move
 * actions carry readable names instead of bare arrows, and the chosen keys are the only value the
 * host owns; checking an item is transient and never leaves the component.
 */
export default function GenUXTransfer({
  label,
  items,
  value,
  onChange,
  availableTitle,
  chosenTitle,
  searchable = false,
  oneWay = false,
  disabled,
}: GenUXTransferProps) {
  const { t } = useI18n();
  const id = useId();
  const { componentDisabled } = ConfigProvider.useConfig();
  const blocked = disabled ?? componentDisabled ?? false;
  const records: Record[] = items.map(item => ({
    key: item.key,
    title: item.label,
    description: item.detail,
    disabled: item.disabled,
  }));
  const chosen = value.filter(key => items.some(item => item.key === key));

  return (
    <div className="genux-transfer" role="group" aria-label={label} aria-describedby={id}>
      <Transfer<Record>
        dataSource={records}
        targetKeys={[...chosen]}
        onChange={next => onChange(next.map(String))}
        disabled={blocked}
        oneWay={oneWay}
        titles={[availableTitle ?? t('Available'), chosenTitle ?? t('Chosen')]}
        // Bare arrows have no accessible name; the move buttons read as actions instead.
        // One-way transfer has no second button, and Ant Design would print its name as loose text.
        actions={oneWay ? [t('Add to chosen')] : [t('Add to chosen'), t('Return to available')]}
        showSearch={searchable}
        filterOption={(input, item) =>
          normalizeSearch([item.title, item.description ?? ''].join(' ')).includes(
            normalizeSearch(input),
          )
        }
        render={item => (
          <span className="genux-transfer-item">
            <span>{item.title}</span>
            {item.description && <span className="genux-transfer-detail">{item.description}</span>}
          </span>
        )}
        locale={{
          searchPlaceholder: t('Search this list'),
          itemUnit: t('item'),
          itemsUnit: t('items'),
          notFoundContent: t('No item matches'),
          remove: t('Remove'),
          selectAll: t('Select every item'),
          deselectAll: t('Clear the selection'),
          removeAll: t('Return every item'),
          removeCurrent: t('Return this item'),
          selectCurrent: t('Select this page'),
          selectInvert: t('Invert the selection'),
        }}
        // Native Transfer renders its own list rows, and neither the row check boxes nor the
        // select-all box can be named through its API. GenUX owns the body instead, so every
        // check box carries the name of the item it checks.
        showSelectAll={false}
        classNames={{ root: 'genux-transfer-control' }}
      >
        {({
          filteredItems,
          selectedKeys,
          onItemSelect,
          onItemSelectAll,
          showRemove,
          onItemRemove,
          disabled: listDisabled,
        }) => {
          const available = filteredItems.filter(item => !item.disabled);
          const allChecked =
            available.length > 0 && available.every(item => selectedKeys.includes(item.key));
          const someChecked = available.some(item => selectedKeys.includes(item.key));
          return (
            <div className="genux-transfer-body">
              {!showRemove && available.length > 0 && (
                <Checkbox
                  className="genux-transfer-all"
                  checked={allChecked}
                  indeterminate={!allChecked && someChecked}
                  disabled={blocked || listDisabled}
                  onChange={() =>
                    onItemSelectAll(
                      available.map(item => item.key),
                      !allChecked,
                    )
                  }
                >
                  {t('Select every item')}
                </Checkbox>
              )}
              <ul className="genux-transfer-rows">
                {filteredItems.map(item => {
                  const unavailable = blocked || listDisabled || item.disabled;
                  return (
                    <li key={String(item.key)}>
                      {showRemove ? (
                        <>
                          <span className="genux-transfer-item">
                            <span>{item.title}</span>
                            {item.description && (
                              <span className="genux-transfer-detail">{item.description}</span>
                            )}
                          </span>
                          <GenUXButton
                            fill="text"
                            text={t('Remove')}
                            disabled={unavailable}
                            aria-label={t('Return {item}', { item: String(item.title) })}
                            onClick={() => onItemRemove?.([item.key])}
                          />
                        </>
                      ) : (
                        <Checkbox
                          checked={selectedKeys.includes(item.key)}
                          disabled={unavailable}
                          onChange={event => onItemSelect(item.key, event.target.checked)}
                        >
                          <span className="genux-transfer-item">
                            <span>{item.title}</span>
                            {item.description && (
                              <span className="genux-transfer-detail">{item.description}</span>
                            )}
                          </span>
                        </Checkbox>
                      )}
                    </li>
                  );
                })}
              </ul>
              {filteredItems.length === 0 && <p role="status">{t('No item matches')}</p>}
            </div>
          );
        }}
      </Transfer>
      <p id={id} role="status" aria-live="polite" aria-atomic="true">
        {blocked
          ? t('Moving items is unavailable. The current lists stay readable.')
          : t('{chosen} of {total} chosen', { chosen: chosen.length, total: items.length })}
      </p>
    </div>
  );
}
