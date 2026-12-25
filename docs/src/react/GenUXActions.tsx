import { Actions } from '@ant-design/x';
export type GenUXActionsProps = {
  items: readonly { key: string; label: string; disabled?: boolean }[];
  onAction: (key: string) => void;
};
export default function GenUXActions(props: GenUXActionsProps) {
  return (
    <div className="genux-reply-actions">
      <Actions
        items={props.items.map(({ key, label, disabled }) => ({
          key,
          actionRender: () => (
            <button type="button" disabled={disabled} onClick={() => props.onAction(key)}>
              {label}
            </button>
          ),
        }))}
      />
    </div>
  );
}
