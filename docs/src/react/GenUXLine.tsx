import ChartTrend from './ChartTrend';
import type { ChartProps, ChartSeries } from './ChartData';

export type GenUXLineSeries = ChartSeries;
export type GenUXLineProps = ChartProps;

export default function GenUXLine(props: GenUXLineProps) {
  return <ChartTrend {...props} variant="line" />;
}
