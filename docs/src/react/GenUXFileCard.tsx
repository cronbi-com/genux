import { FileCard, type FileCardProps } from '@ant-design/x';
export type GenUXFileCardProps = FileCardProps;
export default function GenUXFileCard(props: GenUXFileCardProps) {
  return (
    <div className="genux-file">
      <FileCard {...props} />
    </div>
  );
}
