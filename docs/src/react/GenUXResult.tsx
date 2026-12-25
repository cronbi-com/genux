import { Result, type ResultProps } from 'antd';
export type GenUXResultProps = ResultProps;
export default function GenUXResult(props: GenUXResultProps) {
  return (
    <section className="genux-outcome" role="status">
      <Result {...props} />
    </section>
  );
}
