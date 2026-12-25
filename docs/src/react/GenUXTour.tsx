import { Tour, type TourProps } from 'antd';
export type GenUXTourProps = TourProps;
export default function GenUXTour(props: GenUXTourProps) {
  return <Tour keyboard {...props} />;
}
