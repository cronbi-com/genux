import { Spin, type SpinProps } from 'antd';
export type GenUXSpinProps = SpinProps & { label: string };
export default function GenUXSpin(props: GenUXSpinProps) {
  const { label, ...rest } = props;
  return (
    <div className="genux-loading" aria-busy={rest.spinning ?? true}>
      <Spin {...rest} />
      <span role="status">{rest.spinning !== false ? label : null}</span>
    </div>
  );
}
