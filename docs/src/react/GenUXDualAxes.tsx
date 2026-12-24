import ChartTrend from './ChartTrend';
import type { ChartProps, ChartSeries } from './ChartData';

export type GenUXDualAxesProps = Omit<ChartProps, 'series'> & {
  columns: ChartSeries;
  line: ChartSeries;
};

export default function GenUXDualAxes({ columns, line, ...props }: GenUXDualAxesProps) {
  return <ChartTrend {...props} series={[columns, line]} variant="dual" />;
}
