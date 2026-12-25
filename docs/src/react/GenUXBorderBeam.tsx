import { useReducedMotion } from './useReducedMotion';
import { BorderBeam, type BorderBeamProps } from 'antd';
export type GenUXBorderBeamProps = BorderBeamProps;
export default function GenUXBorderBeam(props: GenUXBorderBeamProps) {
  const reduced = useReducedMotion();
  return <div className="genux-beam">{reduced ? props.children : <BorderBeam {...props} />}</div>;
}
