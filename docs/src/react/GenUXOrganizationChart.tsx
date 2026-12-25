import GenUXGraph from './GenUXGraph';
import { treeModel, type GenUXGraphCommonProps, type GenUXTreeNode } from './GenUXGraphModel';
import { organizationView } from './GenUXGraphViews';

export type GenUXOrganizationChartProps = GenUXGraphCommonProps & {
  /** The first item with everything below it. */
  data: GenUXTreeNode;
  /** Levels open at the start. Setting it adds a button to every branch. */
  defaultExpandLevel?: number;
};

/** People or teams and the place each one reports to. */
export default function GenUXOrganizationChart({ data, ...rest }: GenUXOrganizationChartProps) {
  return <GenUXGraph {...rest} model={treeModel(data)} view={organizationView} />;
}
