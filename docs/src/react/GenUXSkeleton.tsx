import { useI18n } from './useI18n';
import { Skeleton, type SkeletonProps } from 'antd';
export type GenUXSkeletonProps = React.PropsWithChildren<SkeletonProps>;
export default function GenUXSkeleton(props: GenUXSkeletonProps) {
  const { t } = useI18n();
  return (
    <div aria-busy={props.loading ?? true} className="genux-placeholder">
      {props.loading !== false && <span role="status">{t('Loading')}</span>}
      <Skeleton active {...props} />
    </div>
  );
}
